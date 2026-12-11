import type { CSSProperties } from 'react';

/** membership: three membership tiers on cards that turn over (demo: day pass, member, founding circle) (animation: scene:membership) */
export default function Membership() {
  return (
    <section id="membership" data-8b-section="membership">
      <div className="membership__head">
        <h2 className="membership__title m-text-2" style={{ '--len': "13" } as CSSProperties}>Join the <b>club</b></h2>
        <p className="m-text-6">Three ways in. No joining fee, no minimum term, and all of them include the good chairs.</p>
      </div>
      <ul className="membership__cards" data-8b-items=":scope > .membership__card" data-8b-fixed="3">
        <li className="membership__card">
          <div className="membership__flip">
            <div className="membership__back m-surface-2" aria-hidden="true">
              <span className="membership__mono">s<b>l</b></span>
              <span className="m-text-3">Day pass</span>
            </div>
            <article className="membership__front m-surface">
              <h3 className="m-text-4">Day <b>pass</b></h3>
              <p className="membership__price">
                <data value="25">£25</data>
                <span className="m-text-3">per visit</span>
              </p>
              <p>For trying us on.</p>
              <ul className="membership__perks">
                <li>Any one club session</li>
                <li>The reading room until close</li>
                <li>Coffee and a pastry on us</li>
              </ul>
              {" "}
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Book a day</span>
              </a>
            </article>
          </div>
        </li>
        <li className="membership__card">
          <div className="membership__flip">
            <div className="membership__back m-surface" aria-hidden="true">
              <span className="membership__mono">s<b>l</b></span>
              <span className="m-text-3">Member</span>
            </div>
            <article className="membership__front m-surface-2">
              <h3 className="m-text-4">Member</h3>
              <p className="membership__price">
                <data value="85">£85</data>
                <span className="m-text-3">per month</span>
              </p>
              <p>For regulars.</p>
              <ul className="membership__perks">
                <li>All four clubs, every week</li>
                <li>First pick of supper club seats</li>
                <li>Bring a friend twice a month</li>
                <li>10% off the edit</li>
              </ul>
              {" "}
              <a className="m-btn-2" href="#contact">
                <span className="m-btn__label">Become a member</span>
              </a>
            </article>
          </div>
        </li>
        <li className="membership__card">
          <div className="membership__flip">
            <div className="membership__back m-surface-2" aria-hidden="true">
              <span className="membership__mono">s<b>l</b></span>
              <span className="m-text-3">Founding circle</span>
            </div>
            <article className="membership__front m-surface-3">
              <h3 className="m-text-4">Founding <b>circle</b></h3>
              <p className="membership__price">
                <data value="180">£180</data>
                <span className="m-text-3">per month</span>
              </p>
              <p>For the long table.</p>
              <ul className="membership__perks">
                <li>Everything in Member</li>
                <li>Your own armchair, reserved</li>
                <li>A weekend away each season</li>
                <li>Host a supper for twenty</li>
              </ul>
              {" "}
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Apply</span>
              </a>
            </article>
          </div>
        </li>
      </ul>
    </section>
  );
}
