import type { CSSProperties } from 'react';
import PausableSection from '@/components/ui/PausableSection';

/** hero: first screen: width-filling two-weight wordmark, tagline, intro, two buttons, portrait, a row of palette chips (animation: scene:hero) */
export default function Hero() {
  return (
    <PausableSection id="hero" data-8b-section="hero">
      <div className="hero__dome-wrap" aria-hidden="true">
        <div className="hero__dome" />
      </div>
      <div className="hero__head">
        <h1 className="hero__mark">
          <span className="u-sr">softlife</span>
          <span className="hero__visual" aria-hidden="true" style={{ '--len': "8" } as CSSProperties}>
            <span className="hero__half hero__half--l">
              <span className="hero__word hero__word--soft">soft</span>
            </span>
            <span className="hero__half hero__half--r">
              <span className="hero__word hero__word--life">l<span className="hero__i">ı<span className="hero__star" /></span>fe</span>
            </span>
          </span>
        </h1>
        <p className="hero__tag m-text-3">
          <span>20</span>
          <span className="hero__tag-line" aria-hidden="true" />
          <span className="hero__tag-text">A softer society for ambitious women</span>
          <span className="hero__tag-line" aria-hidden="true" />
          <span>19</span>
        </p>
      </div>
      <div className="hero__lede">
        <div className="hero__lede-inner">
          <p className="m-text-6">A members' house in London for women who build big things at a humane pace. Pilates before pastries, suppers that run long, and a reading room where nobody asks what you do.</p>
          <div className="hero__actions">
            <a className="m-btn" href="#membership">
              <span className="m-btn__label">Become a member</span>
            </a>
            {" "}
            <a className="m-link" href="#week">See the week</a>
          </div>
        </div>
      </div>
      <figure className="hero__photo">
        <div className="hero__photo-frame">
          <img src="https://images.unsplash.com/photo-1779675787840-583deb86ec9a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d29tYW4lMjBsb3VuZ2luZyUyMHBpbmt8ZW58MXwxfHx8MTc5MTIxMDQ5NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" alt="A woman in a pink tracksuit stretched out on a blue velvet sofa" width="2303" height="3455" fetchPriority="high" />
        </div>
      </figure>
      <div className="hero__swatches" aria-hidden="true">
        <ul className="hero__group hero__group--l">
          <li className="hero__swatch">
            <span className="hero__chip" />
          </li>
          <li className="hero__swatch">
            <span className="hero__chip" />
          </li>
          <li className="hero__swatch">
            <span className="hero__chip" />
          </li>
        </ul>
        {" "}
        <span className="hero__slot" />
        {" "}
        <ul className="hero__group hero__group--r">
          <li className="hero__swatch">
            <span className="hero__chip" />
          </li>
          <li className="hero__swatch">
            <span className="hero__chip" />
          </li>
          <li className="hero__swatch">
            <span className="hero__chip" />
          </li>
        </ul>
      </div>
    </PausableSection>
  );
}
