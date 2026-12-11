import type { CSSProperties } from 'react';

/** letter: founder's letter with a handwritten signature and an arch portrait (animation: scene:letter) */
export default function Letter() {
  return (
    <section id="letter" data-8b-section="letter">
      <div className="letter__layout">
        <div className="letter__portrait m-arch">
          <img src="https://images.unsplash.com/photo-1693846720620-f8395fce330d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8d29tYW4lMjBpbiUyMHBpbmslMjBkcmVzcyUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTEyMTY1NzR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="Margot Ellery, the founder, in a dusty-pink silk blouse, resting her chin on her hand" width="3886" height="5829" loading="lazy" />
        </div>
        <div className="letter__sheet m-surface-4">
          <h2 className="m-text-2" data-8b-motion="embolden">Dear <b data-8b-split="words">you,</b></h2>
          <div className="letter__body">
            <p>I started softlife in 2019 after a year of saying yes to everything and enjoying almost none of it. I wanted a place where ambitious women could rest without apologising — somewhere with good chairs, better soup and a ban on the word hustle.</p>
            <p>Six years on there are eight hundred of us. We run companies, raise children, write books and occasionally do absolutely nothing. All of it counts.</p>
            <p>Come for a slow morning. Stay for supper.</p>
          </div>
          <div className="letter__sign">
            <p className="letter__signature m-text-5" data-8b-motion="ink">Margot</p>
            <p className="m-text-3">Margot Ellery · Founder</p>
          </div>
        </div>
      </div>
      <p className="letter__motto m-text-2" aria-hidden="true" style={{ '--len': "17" } as CSSProperties}>Rest <b>responsibly.</b></p>
    </section>
  );
}
