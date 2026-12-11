import type { CSSProperties } from 'react';

/** board: moodboard collage of twelve tiles: photos, type posters, gingham and stripes (animation: scene:board) */
export default function Board() {
  return (
    <section id="board" data-8b-section="board">
      <div className="board__head">
        <h2 className="m-text-2">Things we're <b>soft on</b></h2>
        <p className="board__lede">The house moodboard — whatever somebody pinned to the wall by the stairs this season.</p>
      </div>
      <ul className="board__grid" data-8b-items=":scope > .board__tile" data-8b-fixed="12">
        <li className="board__tile board__tile--car" style={{ '--board-tilt': "-9deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1762088520544-81f5dc968e26?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cGFzdGVsJTIwYmx1ZSUyMHZpbnRhZ2UlMjBjYXJ8ZW58MXwwfHx8MTc5MTIxMDUzN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=210&q=60" alt="The chrome grille and headlights of a pale blue vintage saloon" width="4132" height="2755" loading="lazy" />
        </li>
        <li className="board__tile board__tile--poster m-surface" style={{ '--board-tilt': "7deg" } as CSSProperties}>
          <p className="board__poster"><span>Slow</span> <span>Soft</span></p>
        </li>
        <li className="board__tile board__tile--legs" style={{ '--board-tilt': "-4deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1779153456432-c8824e5f53bd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cmVkJTIwaGVlbHMlMjBsZWdzfGVufDF8MXx8fDE3OTEyMTA1Mzl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=130&q=60" alt="Legs in a pink shift dress, white socks and red heels" width="3744" height="5616" loading="lazy" />
        </li>
        <li className="board__tile board__tile--lockup m-surface-2" style={{ '--board-tilt': "11deg" } as CSSProperties}>
          <p className="board__lockup"><span>The</span> <span className="board__script m-text-5">sunday</span> <span>Club</span></p>
        </li>
        <li className="board__tile board__tile--drink" style={{ '--board-tilt': "-13deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1589378938275-947b7adf8665?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cGluayUyMGNvY2t0YWlsJTIwZ2xhc3Nlc3xlbnwxfDF8fHwxNzkxMjEwNTQwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=160&q=60" alt="A red cocktail in a coupe glass on a pink tabletop" width="3794" height="4742" loading="lazy" />
        </li>
        <li className="board__tile board__tile--lips" style={{ '--board-tilt': "5deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1579752515149-489d8d711342?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cmVkJTIwbGlwc3RpY2slMjBnbG9zc3klMjBsaXBzfGVufDF8MHx8fDE3OTEyMTA1Mzh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=150&q=60" alt="Close-up of glossy red lips puckered for a kiss" width="4727" height="3151" loading="lazy" />
        </li>
        <li className="board__tile board__tile--gingham" style={{ '--board-tilt': "9deg" } as CSSProperties}>
          <span className="m-badge">Picnic season</span>
        </li>
        <li className="board__tile board__tile--chair" style={{ '--board-tilt': "-6deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1617475205095-a3e4b5c9890e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8d29tYW4lMjBsb3VuZ2luZyUyMHBpbmt8ZW58MXwxfHx8MTc5MTIxMDQ5NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=130&q=60" alt="A woman laughing in a vintage armchair against a pink wall, a book in one hand and her boots kicked up" width="2172" height="3258" loading="lazy" />
        </li>
        <li className="board__tile board__tile--ooo m-surface-4" style={{ '--board-tilt': "3deg" } as CSSProperties}>
          <p className="board__ooo">
            <span className="board__ooo-big">out of <b>office</b></span>
            <span className="m-text-3">Back Monday-ish</span>
          </p>
        </li>
        <li className="board__tile board__tile--stripes" style={{ '--board-tilt': "-11deg" } as CSSProperties}>
          <p className="board__quote">do less, <b>beautifully</b></p>
        </li>
        <li className="board__tile board__tile--gift" style={{ '--board-tilt': "8deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1617118601021-4992c028fe5d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cGluayUyMGdpZnQlMjBib3h8ZW58MXwxfHx8MTc5MTIxMDU4Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=110&q=60" alt="A magenta gift box tied with a pink and red ribbon" width="4000" height="6000" loading="lazy" />
        </li>
        <li className="board__tile board__tile--roses" style={{ '--board-tilt': "-3deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1580740132087-761c25cacbf6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8cmVkJTIwcm9zZXMlMjBib3VxdWV0fGVufDF8MXx8fDE3OTEyMTA1ODN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=100&q=60" alt="A tight bouquet of red roses with a few fallen petals on white" width="3906" height="5870" loading="lazy" />
        </li>
      </ul>
    </section>
  );
}
