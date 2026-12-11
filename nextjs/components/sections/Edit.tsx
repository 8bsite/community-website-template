/** edit: small shop: four products with photo, details, price and Add to bag (animation: scene:edit) */
export default function Edit() {
  return (
    <section id="edit" data-8b-section="edit">
      <div className="edit__head">
        <h2 className="m-text-2" data-8b-motion="embolden">The soft <b data-8b-split="words">edit</b></h2>
        <p className="m-text-6">Things from the house you can take home, made in small runs with people we like.</p>
      </div>
      <div className="edit__body">
        <div className="edit__stage" data-8b-items=":scope > .edit__shot" data-8b-fixed="4">
          <figure className="edit__shot">
            <div className="edit__slide">
              <div className="edit__hold">
                <div className="edit__arch m-arch">
                  <img src="https://images.unsplash.com/photo-1768696082668-411638a55476?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2lsayUyMHBhamFtYXN8ZW58MXwxfHx8MTc5MTIxMDU0MHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=210&q=60" alt="A pink pyjama set with white piping on a hanger" width="4160" height="6240" loading="lazy" />
                </div>
              </div>
            </div>
          </figure>
          <figure className="edit__shot">
            <div className="edit__slide">
              <div className="edit__hold">
                <div className="edit__arch m-arch">
                  <img src="https://images.unsplash.com/photo-1611497402455-9848faa74cfc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2FuZGxlJTIwcGlua3xlbnwxfDF8fHwxNzkxMjEwNTQxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60" alt="A lit candle in a glass beside pastel macarons on a windowsill" width="4000" height="5340" loading="lazy" />
                </div>
              </div>
            </div>
          </figure>
          <figure className="edit__shot">
            <div className="edit__slide">
              <div className="edit__hold">
                <div className="edit__arch m-arch">
                  <img src="https://images.unsplash.com/photo-1590708024614-4edd2104a840?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bm90ZWJvb2slMjBwZW4lMjBwaW5rJTIwZGVza3xlbnwxfDF8fHwxNzkxMjEwNTQxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=230&q=60" alt="A pink notebook and a gold pen among peonies on a white desk" width="2000" height="3000" loading="lazy" />
                </div>
              </div>
            </div>
          </figure>
          <figure className="edit__shot">
            <div className="edit__slide">
              <div className="edit__hold">
                <div className="edit__arch m-arch">
                  <img src="https://images.unsplash.com/photo-1785365801490-6ffde36bd1fe?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YmF0aCUyMHNhbHRzJTIwcGlua3xlbnwxfDF8fHwxNzkxMjEwNTQyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=230&q=60" alt="A bathtub of pink water scattered with dried flowers" width="3744" height="5616" loading="lazy" />
                </div>
              </div>
            </div>
          </figure>
        </div>
        <div className="edit__list" data-8b-items=":scope > .edit__item">
          <article className="edit__item">
            <h3 className="m-text-4">Sunday <b>silk set</b></h3>
            <p className="m-text-3">Washed silk · Peony · S–XL</p>
            <p>Pyjamas cut loose enough for a long lie-in and smart enough for the door when the pastries arrive.</p>
            <p className="edit__price">
              <data value="120">£120</data>
            </p>
            {" "}
            <button className="m-btn" type="button">
              <span className="m-btn__label">Add to bag</span>
            </button>
          </article>
          <article className="edit__item">
            <h3 className="m-text-4">Slow hour <b>candle</b></h3>
            <p className="m-text-3">Fig leaf · Linen · Smoke</p>
            <p>Poured in the house kitchen. Burns for sixty slow evenings, or one very long bath.</p>
            <p className="edit__price">
              <data value="38">£38</data>
            </p>
            {" "}
            <button className="m-btn" type="button">
              <span className="m-btn__label">Add to bag</span>
            </button>
          </article>
          <article className="edit__item">
            <h3 className="m-text-4">Do-less <b>planner</b></h3>
            <p className="m-text-3">Undated · Cloth bound</p>
            <p>One task per day and a whole page for lunch plans. Comes with a gold pen and no guilt.</p>
            <p className="edit__price">
              <data value="24">£24</data>
            </p>
            {" "}
            <button className="m-btn" type="button">
              <span className="m-btn__label">Add to bag</span>
            </button>
          </article>
          <article className="edit__item">
            <h3 className="m-text-4">Petal <b>soak</b></h3>
            <p className="m-text-3">Rose · Pink salt · 400 g</p>
            <p>Dried petals and pink salt for a bath that takes up the whole evening on purpose.</p>
            <p className="edit__price">
              <data value="28">£28</data>
            </p>
            {" "}
            <button className="m-btn" type="button">
              <span className="m-btn__label">Add to bag</span>
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}
