import ContactForm from '@/components/ui/ContactForm';

/** contact: address, hours, email, phone and a contact form beside an arch photo of the front door (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="contact__layout">
        <div className="contact__door m-arch">
          <img src="https://images.unsplash.com/photo-1764253340476-879788b70779?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cGluayUyMGZyb250JTIwZG9vcnxlbnwxfDF8fHwxNzkxMjEwNTQzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="A bright pink front door under a white fanlight on a red-brick house framed by ivy" width="5152" height="7728" loading="lazy" />
          {" "}
          <span className="contact__leaf contact__leaf--l" aria-hidden="true" />
          {" "}
          <span className="contact__leaf contact__leaf--r" aria-hidden="true" />
        </div>
        <div className="contact__info">
          <h2 className="m-text-2" data-8b-motion="embolden">Come <b data-8b-split="words">over</b></h2>
          <div className="contact__details">
            <div>
              <h3 className="m-text-3">The house</h3>
              <address>14 Linden Row<br />London W11 2QP</address>
            </div>
            <div>
              <h3 className="m-text-3">Hours</h3>
              <p>Mon–Fri 7:30–23:00<br />Sat–Sun 9:00–23:00</p>
            </div>
            <div>
              <h3 className="m-text-3">Write</h3>
              <p>
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@softlife.example">hello@softlife.example</a>
              </p>
            </div>
            <div>
              <h3 className="m-text-3">Call</h3>
              <p>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+442000000000">+44 20 0000 0000</a>
              </p>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
