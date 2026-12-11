/** faq: questions and answers (native <details>) beside a heading and an email link */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="faq__layout">
        <div className="faq__intro">
          <h2 className="m-text-2" data-8b-motion="embolden">Good <b data-8b-split="words">questions</b></h2>
          <p>Anything else, write to us — a real person answers within a day.</p>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@softlife.example">hello@softlife.example</a>
        </div>
        <div className="faq__list" data-8b-items=":scope > .faq__item">
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">Do I need to be a member to visit?</span>
              <span className="faq__icon" aria-hidden="true">
                <span className="faq__fill" />
              </span>
            </summary>
            <p className="faq__a">No. A day pass gets you through the door for any one session plus the reading room. Most members started that way.</p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">Who is the house for?</span>
              <span className="faq__icon" aria-hidden="true">
                <span className="faq__fill" />
              </span>
            </summary>
            <p className="faq__a">The house is built for women and non-binary people. Guests of any gender are welcome at supper club and on open evenings.</p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">Can I pause my membership?</span>
              <span className="faq__icon" aria-hidden="true">
                <span className="faq__fill" />
              </span>
            </summary>
            <p className="faq__a">Yes, for up to three months a year and without a fee. Life happens; so do long holidays.</p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">Is there a joining fee?</span>
              <span className="faq__icon" aria-hidden="true">
                <span className="faq__fill" />
              </span>
            </summary>
            <p className="faq__a">No joining fee and no minimum term. Cancel any time with thirty days' notice.</p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">Can I bring my laptop?</span>
              <span className="faq__icon" aria-hidden="true">
                <span className="faq__fill" />
              </span>
            </summary>
            <p className="faq__a">In Office Hours and the garden, yes. The reading room and the supper table are screen-free.</p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">Do you host private events?</span>
              <span className="faq__icon" aria-hidden="true">
                <span className="faq__fill" />
              </span>
            </summary>
            <p className="faq__a">Founding circle members can host suppers for up to twenty guests. Ask us about birthdays and book launches.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
