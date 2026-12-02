# Yummy Restaurant — Build Backlog

Tasks are arranged according to the phases in `PRD.md` (Section 10).
Completed tasks are marked with `✓`.

## Phase 1: Scaffold
- [✓] Create project folder structure (`index.html`, `style.css`, `script.js`, `assets/`, `README.md`, `.gitignore`)
- [✓] Set up base HTML5 document (`lang="ms"`), Google Fonts (`Lora`, `Nunito`), and CSS colour tokens (`#B5541C`, `#E8A33D`, `#FFF8EE`, `#3B2A20`)
- [✓] Verify empty working scaffold with no frameworks or build steps

## Phase 2: Hero & Main Email Button
- [✓] Build Hero section (`#hero`) with PRD headline and sub-headline
- [✓] Add main `"E-mel Kami"` CTA button (`mailto:balqisellea@gmail.com?subject=Pertanyaan%20Yummy%20Restaurant`)
- [✓] Create and link labelled hero placeholder image (`assets/hero-placeholder.svg`) with `alt` text

## Phase 3: Remaining Landing Page Sections
- [✓] Build 4.2 Problem and Solution section (`#problem-solution`)
- [✓] Build 4.3 Benefits section (`#benefits`) with the 3 benefit cards
- [✓] Build 4.4 Offer and Price section (`#menu`) with Roti Canai (RM2.00), Nasi Lemak Biasa (RM4.00), Teh Tarik (RM2.50), labelled dish placeholder images, and `"E-mel Kami"` CTA
- [✓] Build 4.5 Proof / Trust section (`#trust`) with honest trust statements and team story draft (no fake testimonials, ratings, or numbers)
- [✓] Build 4.6 About Us section (`#about`)
- [✓] Build 4.7 FAQ section (`#faq`) with single-open accordion logic in `script.js`
- [✓] Build 4.8 Final Call-to-Action section (`#cta`) with `"E-mel Kami"` button
- [✓] Build 4.9 Footer with `Yummy Restaurant`, plain-text + clickable `balqisellea@gmail.com`, and `© 2026 Yummy Restaurant`
- [✓] Add header anchor navigation links (`#benefits`, `#menu`, `#about`, `#faq`, `#cta`)

## Phase 4: Responsive Design & Polish
- [✓] Implement mobile-first CSS grid/flex layout supporting `360px` to `1440px` without horizontal overflow
- [✓] Enforce minimum `44px` interactive height on navigation links, buttons, and FAQ triggers
- [✓] Apply semantic HTML, single `<h1>`, heading order, `alt` text, `:focus-visible` outlines, and accessible `aria-expanded` / `aria-controls` attributes

## Phase 5: Checks & Pre-Publish Content (Pending Team Confirmation)
- [ ] Confirm and add `[TBC]` details in `index.html`: owner/team name, founding story sentence, restaurant address, and opening hours (keeping zero `TBC` text visible)
- [ ] Replace labelled SVG placeholders in `assets/` with checked real photos (compressed under 300 KB)
- [ ] Complete manual Section 12 test checklist in Chrome (desktop & phone): tap `mailto:` button, test FAQ toggle, verify zero console errors, check 360px–1440px responsiveness
- [ ] *(Could-Have, only after Must/Should items pass & address/photos are confirmed)* Add photo gallery and footer map link

## Phase 6: Publish
- [ ] Create public GitHub repository `yummy-restaurant-landing` and push `main` branch
- [ ] Deploy to Vercel (free Hobby plan, Framework Preset: `Other`)
- [ ] Test live public URL on phone and laptop and record repo/live links in `PRD.md`
