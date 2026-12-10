# Lab 4

## Part 1 — vanilla JavaScript

```bash
cd vanilla
```

Serve the folder with any static server, then open `index.html`. There is also a ready page at `vanilla/index.html`.

Implemented:
- `localStorage`: system and browser information is saved under `systemInfo`, `userAgent`, `platform`; all saved keys are rendered in the footer.
- Async `fetch` from `https://jsonplaceholder.typicode.com/posts/20/comments`; comments are rendered in received order as cards.
- Event listeners for theme toggling, closing the contact modal, form timing.
- Contact form fields: name, email, phone, message; `Formspree` `POST`; shown after 60 seconds; can be closed; not reopened after it was closed during the session.
- Theme: automatic `light` / `dark` choice; `light` from 07:00 to 21:00, `dark` otherwise; manual toggle; `dark-mode` and `dark` classes.

Replace `https://formspree.io/f/ВАШ_ЕНДПОЙНТ` in `vanilla/index.html` with your Formspree endpoint. Replace `posts/20` with your variant number if it is not 20.

## Part 2 — React

```bash
cd lab_2_react
npm install
cp .env.example .env
npm run dev
npm run lint
npm run build
```

Windows PowerShell:
```powershell
Copy-Item .env.example .env
```

In `.env`, set:
```text
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/YOUR_ENDPOINT
```

Restart `npm run dev` after changing `.env`.

React components:
- `Footer.jsx`: saves `navigator` / browser / OS data, writes `systemInfo`, `userAgent`, `platform`, reads data back from `localStorage`, renders all saved entries.
- `Reviews.jsx`: `useEffect` + `fetch`, `useState`, ordered `.map()` cards from `https://jsonplaceholder.typicode.com/posts/20/comments`; variant number `20`.
- `ContactForm.jsx`: `isOpen`, `setTimeout(..., 60000)`, close button, `hasBeenClosed`, required fields, Formspree `action`, `method="POST"`.
- `App.jsx` + `Header.jsx`: `theme`, automatic `light` / `dark` selection by current hour, manual toggle, `dark-mode` / `dark` classes, `@custom-variant dark` in `src/index.css`.

Conditional rendering uses `{isOpen && <Modal />}`; this component renders `{isOpen && <ContactModal onClose={closeForm} />}`.

Without `VITE_FORMSPREE_ENDPOINT`, the rendered `action` keeps the `ВАШ_ЕНДПОЙНТ` placeholder. Real email delivery requires a real Formspree form endpoint; no external account or secret is committed.
