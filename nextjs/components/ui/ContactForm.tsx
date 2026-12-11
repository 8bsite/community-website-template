'use client';

import { useState, type FormEvent } from 'react';

/** The contact form: checks the fields, shows the thank-you line and clears the form. It sends nothing. */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setSent(true);
    form.reset();
  };

  return (
    <form data-8b-placeholder="form" className="contact__form m-surface-4" action="#contact" method="post" onSubmit={submit}>
      <label className="m-field">
        <span className="m-field__label">Your name</span>
        <input name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field contact__wide">
        <span className="m-field__label">I'd like</span>
        <select name="interest">
          <option>A day pass</option>
          <option>Membership</option>
          <option>The founding circle</option>
          <option>A private supper</option>
        </select>
      </label>
      {" "}
      <label className="m-field contact__wide">
        <span className="m-field__label">A note</span>
        <textarea name="message" rows={3} />
      </label>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Send note</span>
      </button>
      {" "}
      <p className="contact__status" role="status" hidden={!sent}>Thank you — we'll write back within a day.</p>
    </form>
  );
}
