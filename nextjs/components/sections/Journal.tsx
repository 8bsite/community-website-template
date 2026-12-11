/** journal: blog: a tall pink poster of two words beside three article entries (animation: scene:journal) */
export default function Journal() {
  return (
    <section id="journal" data-8b-section="journal">
      <div className="journal__head">
        <h2 className="m-text-2" data-8b-motion="embolden">Notes from the <b data-8b-split="words">reading room</b></h2>
        {" "}
        <a className="m-link" href="#journal">All notes</a>
      </div>
      <div className="journal__layout">
        <div className="journal__poster m-surface" aria-hidden="true">
          <p className="journal__type">
            <span className="journal__word">Slow</span>
            <span className="journal__word">Reads</span>
          </p>
        </div>
        <ol className="journal__list" data-8b-items=":scope > .journal__entry">
          <li className="journal__entry">
            <div className="journal__thumb">
              <img src="https://images.unsplash.com/photo-1693219672898-4b5c40e404c7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bG9uZyUyMGx1bmNoJTIwd2luZSUyMGdsYXNzZXMlMjBzdW5saWdodHxlbnwxfDB8fHwxNzkxMjEwNTgxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=340&q=60" alt="Two wine glasses casting long afternoon shadows across a table" width="5616" height="3744" loading="lazy" />
            </div>
            <div className="journal__text">
              <span className="m-badge">Rituals</span>
              {" "}
              <h3 className="m-text-4">The case for the <b>two-hour lunch</b></h3>
              <p>Why our best decisions get made over a second course, and how to defend your calendar for one.</p>
              <p className="m-text-3">6 min read</p>
              {" "}
              <a className="m-link" href="#journal">Read the note</a>
            </div>
          </li>
          <li className="journal__entry">
            <div className="journal__thumb">
              <img src="https://images.unsplash.com/photo-1642543492530-872bdd96321e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d29tYW4lMjB3cml0aW5nJTIwbGV0dGVyfGVufDF8MHx8fDE3OTEyMTA1ODJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=340&q=60" alt="A hand resting by an open white envelope on a wooden table" width="5440" height="3627" loading="lazy" />
            </div>
            <div className="journal__text">
              <span className="m-badge">Work</span>
              {" "}
              <h3 className="m-text-4">How to say no, <b>softly</b></h3>
              <p>Five polite sentences for turning down the meeting that could have been a voice note.</p>
              <p className="m-text-3">4 min read</p>
              {" "}
              <a className="m-link" href="#journal">Read the note</a>
            </div>
          </li>
          <li className="journal__entry">
            <div className="journal__thumb">
              <img src="https://images.unsplash.com/photo-1615976909545-a2d402c7dac3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c3RhY2slMjBvZiUyMGJvb2tzJTIwcGlua3xlbnwxfDF8fHwxNzkxMjEwNTgxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=180&q=60" alt="A stack of pink and red books on a white table" width="3648" height="5472" loading="lazy" />
            </div>
            <div className="journal__text">
              <span className="m-badge">Reading</span>
              {" "}
              <h3 className="m-text-4">Twelve books for a <b>slow Sunday</b></h3>
              <p>The members' shortlist, from a beach-house mystery to the essay everyone underlined twice.</p>
              <p className="m-text-3">8 min read</p>
              {" "}
              <a className="m-link" href="#journal">Read the note</a>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
