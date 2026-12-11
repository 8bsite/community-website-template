'use client';

import { useEffect, useRef, useState } from 'react';

const BAR_LINKS = [
  { href: '#week', label: 'The week' },
  { href: '#clubs', label: 'Clubs' },
  { href: '#board', label: 'The board' },
  { href: '#edit', label: 'Shop' },
  { href: '#journal', label: 'Journal' },
  { href: '#contact', label: 'Visit' }
];

const MENU_LINKS = [
  { href: '#week', label: 'The week' },
  { href: '#clubs', label: 'Clubs' },
  { href: '#board', label: 'The board' },
  { href: '#edit', label: 'Shop' },
  { href: '#journal', label: 'Journal' },
  { href: '#membership', label: 'Membership' },
  { href: '#contact', label: 'Visit' }
];

/** navigation: top bar: wordmark, section links, Join button; phone menu overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef(true);
  const opened = useRef(false);

  // The bar hides while scrolling down and returns on scrolling up or when it takes focus.
  useEffect(() => {
    let lastY = scrollY;
    const onScroll = () => {
      const y = scrollY;
      if (Math.abs(y - lastY) < 6) return;
      if (y > lastY && y > 160 && !bar.current?.contains(document.activeElement)) setHidden(true);
      else if (y < lastY) setHidden(false);
      lastY = y;
    };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  // The menu covers the page: stop the smooth wheel scrolling and the page scroll under it, and move focus.
  useEffect(() => {
    if (open) {
      opened.current = true;
      window.motionKit?.wheel?.stop();
      document.documentElement.style.overflow = 'hidden';
      closeButton.current?.focus();
    } else if (opened.current) {
      document.documentElement.style.overflow = '';
      window.motionKit?.wheel?.start();
      if (returnFocus.current) toggle.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') shut();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const shut = (focusToggle = true) => {
    returnFocus.current = focusToggle;
    setOpen(false);
  };

  return (
    <header id="nav" data-8b-section="navigation">
      <div className="nav__bar" ref={bar} data-hidden={hidden ? '' : undefined} onFocus={() => setHidden(false)}>
        <a className="nav__logo" href="#hero">soft<b>life</b></a>
        {" "}
        <nav aria-label="Main">
          <ul className="nav__links">
            {BAR_LINKS.map(link => (
              <li key={link.href}>
                <a className="m-link-2" href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        {" "}
        <a className="m-btn nav__cta" href="#membership">
          <span className="m-btn__label">Join</span>
        </a>
        {" "}
        <button className="m-icon-btn nav__toggle" type="button" aria-expanded={open} aria-controls="menu" ref={toggle} onClick={() => setOpen(true)}>
          <span className="u-sr">Open menu</span>
          <span className="m-icon-btn__glyph" aria-hidden="true" />
        </button>
      </div>
      <div className="menu" id="menu" hidden={!open} role="dialog" aria-modal="true" aria-label="Menu" onClick={event => { if ((event.target as HTMLElement).closest('a')) shut(false); }}>
        <div className="menu__top">
          <a className="nav__logo" href="#hero">soft<b>life</b></a>
          {" "}
          <button className="m-icon-btn menu__close" type="button" ref={closeButton} onClick={() => shut()}>
            <span className="u-sr">Close menu</span>
            <span className="m-icon-btn__glyph" aria-hidden="true" />
          </button>
        </div>
        <ul className="menu__links">
          {MENU_LINKS.map(link => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        {" "}
        <a className="m-btn-2" href="#membership">
          <span className="m-btn__label">Become a member</span>
        </a>
      </div>
    </header>
  );
}
