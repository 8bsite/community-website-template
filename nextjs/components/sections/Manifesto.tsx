/** manifesto: statement on an oxblood ground: the principle in two weights, a founding note and a link (animation: scene:manifesto) */
export default function Manifesto() {
  return (
    <section id="manifesto" data-8b-section="manifesto">
      <div className="manifesto__ground" aria-hidden="true" />
      <div className="manifesto__inner">
        <h2 className="m-rule" data-8b-motion="rule" data-8b-items=".m-rule__line">
          <span className="m-rule__line" aria-hidden="true" />
          <span className="m-rule__label">The softlife principle</span>
          <span className="m-rule__line" aria-hidden="true" />
        </h2>
        <p className="manifesto__text m-text-2" data-8b-split="words">We think the good life is not a race. <b>Rest is a strategy.</b> Softness is a <b>strength.</b> A slow morning is a perfectly serious plan, and the best ideas turn up somewhere between the second coffee and the long way home. So we built a house for doing <b>less, beautifully,</b> together.</p>
        <div className="manifesto__foot">
          <p className="manifesto__note">Founded in 2019 by Margot Ellery and eleven very tired friends. Eight hundred members later, the chairs are still the point.</p>
          {" "}
          <a className="m-link" href="#letter">Read Margot's note</a>
        </div>
      </div>
    </section>
  );
}
