# AGENTS.md: community website template (Next.js)

Community and members' club website for a women's social house. Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. A pure HTML and CSS version of the same page exists separately: edit this project, not both.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-off` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Interactive parts and the attributes they set: `components/sections/Nav.tsx` (`data-hidden` on `.nav__bar`, `aria-expanded` on `.nav__toggle`, `hidden` on `.menu`; it also stops the smooth wheel while the menu is open), `components/ui/PausableSection.tsx` (`data-paused` on `#hero`), `components/ui/ContactForm.tsx` (`hidden` on `.contact__status`).
- Selectors the scene scripts use in `lib/motion/scenes.js`: `.manifesto__text` `.w` (manifesto), `.board__grid` `.board__tile` (board), `.journal__poster` `.journal__word` (journal).
- The scroll motion targets these classes in the CSS, so keep them on the same elements: hero `.hero__dome` `.hero__word--soft` `.hero__word--life` `.hero__tag` `.hero__group--l` `.hero__group--r` `.hero__photo-frame` `.hero__lede-inner`; manifesto `.manifesto__ground` `.manifesto__inner` `.manifesto__text`; week `.week__days` `.week__day` `.week__clip` `.week__frame` `.week__swatch` `.week__title` `.week__note`; board `.board__grid` `.board__tile`; edit `.edit__stage` `.edit__shot` `.edit__slide` `.edit__hold` `.edit__arch` `.edit__list` `.edit__item`; journal `.journal__poster` `.journal__type` `.journal__word`; letter `.letter__motto`; membership `.membership__title` `.membership__cards` `.membership__card` `.membership__flip` `.membership__back`; contact `.contact__door` `.contact__leaf--l` `.contact__leaf--r`.
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `Rest responsibly.` is 17, `Join the club` is 13.
- The hero wordmark is split into spans so each half can move; the sparkle over the i is a separate span. For a new name, edit the visible spans and the screen-reader text in the h1, and update `--len`.
- The palette chips in the hero, the week's swatches and the club and card colours come from the CSS variables in the tokens file in `styles/`: recolour there. Colours: cream page background `#fcf8f3`, oxblood text `#720808`, crimson headings and buttons `#a10728`, pink panels and footer `#fec6d3`, blush panels `#f6e6e5`, powder blue tiles `#bad4ed`, pale blue stripes `#dae9f7`, linen behind arch photos `#efe4d8`. Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, phone, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Join / Become a member buttons in the nav (`components/sections/Nav.tsx`), the hero and the phone menu: now `#membership`; owner's target: the sign-up or application page, or keep the anchor.
- Book a day / Become a member / Apply buttons on the membership cards: now `#contact`; owner's target: the sign-up, booking or payment URL of each tier.
- Add to bag buttons in the shop (`components/sections/Edit.tsx`): now nowhere (plain buttons); owner's target: the shop's product or checkout pages (as links), or remove the shop section.
- All notes and Read the note links in the journal: now `#journal`; owner's target: the blog index and the article URLs.
- Newsletter link in the footer: now `#contact`; owner's target: the newsletter sign-up URL.
- Privacy and Terms links in the footer: now `#footer`; owner's target: the privacy policy and terms pages.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `interest`, `message`) sends nothing: post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()`, or delete the form.
- The name softlife (any letter case) and the favicon `app/icon.svg`.
- Photos (24, Unsplash: hero 1, week 7, board 7, edit 4, journal 3, letter 1, contact 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- Title, description and Open Graph tags in `app/layout.tsx`.

## Ask the owner for
All demo text, never to be invented:
- The brand and company: "softlife", "softlife Society Ltd." (footer copyright) and "A members' house in London" (footer, title, description, hero).
- Founding year 2019: the hero tagline split as "20" and "19", "Founded in 2019 by Margot Ellery and eleven very tired friends" (manifesto), "I started softlife in 2019" and "Six years on" (letter).
- The founder Margot Ellery: name, signature and portrait (letter), "Read Margot's note" (manifesto).
- Member numbers: "Eight hundred members" (manifesto), "there are eight hundred of us" (letter).
- The address "14 Linden Row, London W11 2QP" (contact, footer), invented, but the postcode format is real.
- Opening hours "Mon-Fri 7:30-23:00, Sat-Sun 9:00-23:00" (contact, footer).
- Email and phone (now hello@softlife.example and +44 20 0000 0000) (faq, contact, footer).
- The weekly programme with times: Mon 8:00 pilates on a reformer, Tue 10:00 co-working, Wed 20:00 reading room, Thu 19:30 supper club with a guest cook, Fri 18:00 lido swim, Sat 9:00 market, Sun all day (week).
- Club schedules: Morning Club daily 7:30-10:00, Supper Club Thursdays 19:30, Reading Room daily 12:00-23:00, Office Hours weekdays 9:00-18:00 (clubs); "two thousand well-thumbed books" and "Laptops close at six" (clubs).
- Shop products and prices: Sunday silk set £120 (washed silk, S-XL), Slow hour candle £38 ("Burns for sixty slow evenings"), Do-less planner £24 (cloth bound, comes with a gold pen), Petal soak £28 (400 g); "made in small runs", "Poured in the house kitchen" (edit).
- Membership prices and terms: Day pass £25 per visit, Member £85 per month, Founding circle £180 per month, and their perks (bring a friend twice a month, 10% off the shop, a reserved armchair, a weekend away each season, host a supper for twenty) (membership).
- Policies: "No joining fee, no minimum term" (membership, faq), "Cancel any time with thirty days' notice", pausing "for up to three months a year and without a fee", the house "built for women and non-binary people", private suppers "for up to twenty guests", screen-free rooms and a garden (faq).
- Service: "a real person answers within a day" (faq) and "we'll write back within a day" (the form's thank-you message, contact).
- Journal reading times: 6, 4 and 8 min read, and "Twelve books" (journal).
- The colour names of the days (Oxblood, Crimson, Peony, Blush, Baby blue, Powder, Linen) in week match the page's palette: rename them if you recolour the page.

## Known limits
- The shop's sticky stage, where each product's photo wipes up over the last, runs only from 1024 px wide in a browser with scroll-driven animations and without reduced motion; elsewhere the shop shows a static mosaic of the four photos and the list.
- The shop stage is timed for four products: CSS rules animate the second to fourth photo by `:nth-of-type`. A fifth photo would sit on top of the stage from the start; add its rules or keep four.
- The membership cards turn over in a set of three: from 900 px the card backs are timed per card by `:nth-of-type(1)` to `(3)`, so a fourth card would turn without its monogram back. Add its rule or keep three.
- Without JavaScript the phone menu button cannot open the overlay. The hero and the footer still link The week, Membership, the letter, Journal and the newsletter, but Clubs, The board and Shop have no other link on phones.
- The Add to bag buttons and the journal links go nowhere: connect them to a shop and to articles, or remove them.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and softlife left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #fcf8f3, `secondary` or `on-surface` #720808, `primary` #a10728, `tertiary` #fec6d3, `blush` #f6e6e5, `powder-blue` #bad4ed, `pale-blue` #dae9f7, `linen` #efe4d8. Fonts: `font-kalnia`, `font-onest`, `font-playwrite-us-trad`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Edit.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`;
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__glyph`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`);
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`, `.m-surface-4`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
