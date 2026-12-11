import type { CSSProperties } from 'react';

/** clubs: four tiles with a giant initial each: the clubs or programmes (demo: morning, supper, reading, office hours) */
export default function Clubs() {
  return (
    <section id="clubs" data-8b-section="clubs">
      <div className="clubs__head">
        <h2 className="m-text-2" data-8b-motion="embolden">Four clubs, <b data-8b-split="words">one house</b></h2>
        <p className="m-text-6">Every member belongs to all four. Turn up when you like, leave when you're sleepy, and bring the friend who needs it most.</p>
      </div>
      <ul className="clubs__grid" data-8b-items=":scope > .clubs__tile">
        <li className="clubs__tile m-surface" data-8b-motion="setdown" style={{ '--setdown-rotate-from': "-5deg" } as CSSProperties}>
          <span className="clubs__mono" aria-hidden="true">M<span className="clubs__seal">softlife</span></span>
          {" "}
          <h3 className="m-text-4">Morning <b>Club</b></h3>
          <p className="clubs__when m-text-3">Daily · 7:30–10:00</p>
          <p className="clubs__text">Pilates, swims and walks before nine, then a breakfast that lasts until ten.</p>
        </li>
        <li className="clubs__tile m-surface-2" data-8b-motion="setdown" style={{ '--setdown-rotate-from': "5deg" } as CSSProperties}>
          <span className="clubs__mono" aria-hidden="true">S<span className="clubs__seal">softlife</span></span>
          {" "}
          <h3 className="m-text-4">Supper <b>Club</b></h3>
          <p className="clubs__when m-text-3">Thursdays · 19:30</p>
          <p className="clubs__text">One long table, a guest cook, seasonal plates and strangers who become regulars by dessert.</p>
        </li>
        <li className="clubs__tile m-surface-3" data-8b-motion="setdown" style={{ '--setdown-rotate-from': "-5deg" } as CSSProperties}>
          <span className="clubs__mono" aria-hidden="true">R<span className="clubs__seal">softlife</span></span>
          {" "}
          <h3 className="m-text-4">Reading <b>Room</b></h3>
          <p className="clubs__when m-text-3">Daily · 12:00–23:00</p>
          <p className="clubs__text">Silent hours, two thousand well-thumbed books and armchairs that are very hard to leave.</p>
        </li>
        <li className="clubs__tile m-surface-4" data-8b-motion="setdown" style={{ '--setdown-rotate-from': "5deg" } as CSSProperties}>
          <span className="clubs__mono" aria-hidden="true">O<span className="clubs__seal">softlife</span></span>
          {" "}
          <h3 className="m-text-4">Office <b>Hours</b></h3>
          <p className="clubs__when m-text-3">Weekdays · 9:00–18:00</p>
          <p className="clubs__text">Quiet desks, good light and a strict no-hustle policy. Laptops close at six.</p>
        </li>
      </ul>
    </section>
  );
}
