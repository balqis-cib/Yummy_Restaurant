# Yummy Restaurant — Landing Page PRD v1.0

## 0. Document Control
| Item | Detail |
|---|---|
| Project | Yummy Restaurant one-page landing page |
| Team | TBC (group name not given) |
| Date | 2 December 2026 |
| Version | 1.0 (workshop prototype) |
| Website language | Bahasa Malaysia (main) with some English |
| Built by | AI coding agent (Google Antigravity; backup: Google AI Studio), reviewed by the team |
| Status | Draft for build |

## 1. Summary and Goal
- **What it is:** A one-page website for Yummy Restaurant, a mamak-style food restaurant.
- **Single conversion goal:** Visitor taps the email button to send an enquiry to balqisellea@gmail.com.
- **Success looks like:** the page opens live on a public free-hosting link (Vercel), works on phone and laptop, and the email button works.

## 2. Customer and Positioning
- **Target customer:** Office workers and students (18–35) who want a quick, comfortable meal.
- **Their problem:** They struggle to find a seat at crowded eateries and have to queue outside before they can eat.
- **Positioning sentence:** For office workers and students who struggle to find a seat and queue outside to eat, Yummy Restaurant is a mamak-style restaurant that offers a variety of food, comfortable dining and friendly service, unlike crowded eateries with limited seating.

## 3. Scope (MoSCoW)
| Priority | Items |
|---|---|
| Must-Have | Hero · Problem and Solution · Benefits · Menu and Prices · Trust (team story) · Final Call-to-Action (email) · Footer with contact |
| Should-Have | FAQ (expand/collapse) · About Us |
| Could-Have | Photo gallery · Map link (as a footer link, only once the address is confirmed). Build these only after all Must and Should items are done and tested. |
| Won't-Have (this version) | Login, payment or checkout, database, back-end, user accounts, admin panel, chatbot with API key, multi-page site, online ordering or table-booking system. No extra requests from the group so far. |

## 4. Page Structure and Draft Copy
Build the sections in this order (9 sections, the maximum). All text below is DRAFT COPY for the team to review. Website text is in Bahasa Malaysia with some English.

### 4.1 Hero
- Headline: "Makan Sedap, Duduk Selesa — Mamak Style di Yummy Restaurant"
- Sub-headline: "Pelbagai pilihan makanan mamak, tempat makan yang selesa dan layanan yang mesra."
- Main button: label "E-mel Kami" → opens `mailto:balqisellea@gmail.com?subject=Pertanyaan%20Yummy%20Restaurant`
- Image: labelled placeholder `assets/hero-placeholder.jpg` (replace later with own photo or a checked free-licence image)

### 4.2 Problem and Solution
- "Penat cari tempat duduk dan beratur di luar sebelum boleh makan?"
- "Di Yummy Restaurant, kami mahu anda makan dengan tenang di tempat yang selesa, bersama makanan mamak yang anda suka."

### 4.3 Benefits
1. **Pelbagai pilihan makanan (Variety of food):** Banyak pilihan hidangan mamak untuk setiap selera.
2. **Makan dengan selesa (Comfortable dining):** Ruang makan yang selesa untuk makan bersama rakan atau rakan sekerja.
3. **Layanan mesra (Friendly service):** Staf yang mesra menyambut anda setiap kali datang.

### 4.4 Offer and Price
Display real prices as a simple menu list or cards (decision: show prices for signature dishes):

| Hidangan | Harga |
|---|---|
| Roti Canai | RM2.00 |
| Nasi Lemak Biasa | RM4.00 |
| Teh Tarik | RM2.50 |

- Line under the menu: "Nak tahu lebih lanjut? E-mel kami." (button same as hero)
- Each dish may have a labelled placeholder image.

### 4.5 Proof / Trust
No real photos, feedback or numbers exist yet. **NO fake testimonials, ratings, awards or numbers.** Use honest trust builders only:
- "Harga dipaparkan secara terbuka." (real prices shown in 4.4)
- "Hubungi kami terus melalui e-mel." (clear contact details)
- Team story (DRAFT, team to fill the TBC parts): "Yummy Restaurant ialah restoran gaya mamak yang dimulakan oleh [TBC: owner or team name]. Kami mahu pelanggan menikmati makanan yang sedap di tempat yang selesa. [TBC: one true sentence about why you started]"

### 4.6 About Us
- DRAFT: "Yummy Restaurant menyajikan makanan gaya mamak dengan pelbagai pilihan hidangan. Lokasi: [TBC: address]. Waktu operasi: [TBC: opening hours]."
- If the address or hours are still TBC at publish time, remove that line (no TBC text may stay visible).

### 4.7 FAQ
Accordion, one answer open at a time (DRAFT):
- **Berapa harga makanan?** Roti Canai RM2.00, Nasi Lemak Biasa RM4.00, Teh Tarik RM2.50.
- **Bagaimana saya boleh hubungi Yummy Restaurant?** E-mel kami di balqisellea@gmail.com.
- **Di mana lokasi restoran?** [TBC: address]
- **Bila waktu operasi?** [TBC: opening hours]
- Remove any FAQ item that still has TBC before publishing.

### 4.8 Final Call-to-Action
- Line: "Ada soalan atau nak tahu lebih lanjut? E-mel kami sekarang."
- Button: "E-mel Kami" (same mailto action as the hero button)

### 4.9 Footer
- Yummy Restaurant · balqisellea@gmail.com (also shown as plain text, in case the visitor's device has no mail app)
- `© 2026 Yummy Restaurant`
- No personal data is collected by the page (no form), so no data notice is needed.

## 5. Design Specification
- **Style:** Warm and friendly (earth tones, cosy mamak feel).
- **Colours (suggested, team to review):** primary `#B5541C` (burnt orange, white text on it), accent `#E8A33D` (mustard, use dark text on it), background `#FFF8EE`, text `#3B2A20`. Keep text easy to read against the background.
- **Fonts (suggested):** heading "Lora", body "Nunito" (Google Fonts), with system-font fallbacks. Max 2 fonts.
- **Layout:** mobile-first, one column on phone, centred content on laptop, generous spacing, buttons at least 44 px tall.
- **Images:** labelled placeholders or free-licence images the team has checked. Do not use photos or logos from Google Images or other brands. Each image has `alt` text and is compressed (target under 300 KB).
- **Logo:** text logo "Yummy Restaurant" (no image logo yet).

## 6. Tech Stack and Constraints (fixed)
- Static site: `index.html`, `style.css`, `script.js`, folder `assets/`
- Plain HTML5, CSS3 and JavaScript only. **No framework, no build step, no npm install required.**
- No back-end, no database, no API keys, no secrets anywhere in the code
- Contact only through external links (`mailto:` link)
- Folder structure:
  - `index.html`
  - `style.css`
  - `script.js`
  - `assets/` (images, logo)
  - `README.md`
  - `.gitignore`
- Repository: GitHub, **public**
- Hosting: **Vercel, free tier**

## 7. Functional Requirements
| ID | Requirement | Acceptance test |
|---|---|---|
| FR-1 | Page shows all Must-Have sections in the order in Section 4 | Scroll top to bottom, nothing missing |
| FR-2 | Main button performs the conversion action | Tap button on phone: the email app opens with the To address balqisellea@gmail.com and the subject filled in |
| FR-3 | Navigation links (if any) scroll to the right section | Click each link |
| FR-4 | Page is responsive from 360 px to 1440 px wide | Browser device toolbar at phone, tablet and laptop sizes: no sideways scrolling, no overlapping text |
| FR-5 | All images load and have `alt` text | Check each image |
| FR-6 | External links open safely (`target="_blank"` with `rel="noopener noreferrer"`) | Inspect links |
| FR-7 | FAQ expands and collapses | Click each question: the answer opens and closes |
| FR-8 | Menu prices match Section 4.4 exactly | Compare each price on the page with this PRD |

## 8. Non-Functional Requirements
- Opens with **no errors** in the browser console
- Total page size reasonable on mobile data (target under 2 MB including images)
- Basic SEO: `<title>`, meta description, one `<h1>`, logical heading order
- Basic accessibility: readable contrast, `alt` text, buttons reachable by keyboard
- Works in current Chrome on phone and laptop

## 9. Security and Content Safety (light-touch, sized for a static page)
**Project:**
- No passwords, tokens, API keys or `.env` files in the repository. `.gitignore` is present.
- The repository is public: only public information goes in. No IC numbers, personal addresses or private phone numbers.
- The email shown (balqisellea@gmail.com) is owned by the team and approved for public display.
- No fake testimonials, fake ratings, fake awards, or claims that are not true (for example, do not claim "halal" unless it is confirmed).
- Images, fonts and logos are own work or have a free licence the team has checked.

**Working with the AI agent:**
- Never paste passwords, tokens or API keys into any AI chat or file.
- Keep the agent set to **ask before running terminal commands** (do not allow auto-run), if the tool has this setting.
- **Review every change** before accepting it. No "accept all".
- Do not let the agent install packages or add libraries that this PRD does not need.
- If the agent wants to open an unknown website or run an unexpected command, stop and ask the trainer.

## 10. Build Plan (phases for the agent)
1. **Scaffold:** create the file structure and a working empty page. Stop and show the preview.
2. **Hero + main button:** build and test the email button first. Stop and show the preview.
3. **Remaining sections** in the order of Section 4.
4. **Responsive and polish:** phone first, then laptop, spacing, colours, images.
5. **Checks:** run through Section 12 and fix problems.
6. **Publish:** push to the GitHub repo and deploy on Vercel (Section 11).

## 11. Repository and Free Hosting (Vercel)
1. The team has no GitHub account yet. Create one at github.com using an email the team owns. Never share the password or any token in an AI chat.
2. Create a **public** repository named `yummy-restaurant-landing`.
3. Put the project files in the main branch.
4. Sign in to Vercel with the GitHub account (free Hobby plan). Choose Add New Project, import the repository, set Framework Preset to "Other", leave the build command and output directory empty, then click Deploy.
5. Open the live link on a phone and confirm it matches the local preview.
6. Free-plan limits change. Vercel's free plan is meant for non-commercial use. Before using the page for a real business, the team checks Vercel's current terms.
- **Live link:** TBC (filled in after publishing)
- **Repo link:** TBC

## 12. Test Checklist (manual, before presenting)
- [ ] Opens on phone and on laptop from the live link
- [ ] Email button works (tap it)
- [ ] Every section present, no spelling mistakes, no placeholder text such as "Lorem ipsum" or "TBC" left visible
- [ ] Menu prices match Section 4.4
- [ ] No sideways scrolling on phone width
- [ ] Images load, text is readable
- [ ] Contact details are correct and public-safe
- [ ] No secrets or private data in the repository

## 13. Definition of Done
Done means: the page is live on a free-hosting link, all Must-Have sections work, the email button works, the Section 12 checklist is fully ticked, and the team can explain the target customer, the marketing angle and how they improved the page with AI.

## 14. Risks and Mitigations
| Risk | Likelihood | Mitigation |
|---|---|---|
| Prompt too vague, agent adds unwanted features | High | Follow this PRD only; Won't-Have list is binding |
| Agent free usage limit runs out | Medium | Switch to Google AI Studio with the backup prompt in Appendix B |
| Page looks broken on phone | Medium | Build mobile-first, test at phone width after every phase |
| Missing images or content (address, hours, photos) | High | Use labelled placeholders; remove TBC text before publishing |
| Email button does nothing on a device without a mail app | Medium | Show the email address as plain text too |
| Secret or private data pushed to public repo | Low | Section 9 rules; review before every commit |
| Vercel free plan is non-commercial | Medium | Check current terms before real business use; GitHub Pages is an alternative |

## 15. Future Features (not in this version)
Online ordering, table booking, payment, login, delivery integration, blog. Each would need a back-end and moves to a later full-stack project.

## 16. Open Items and Assumptions
- Open (TBC): team name · restaurant address · opening hours · halal status (do not claim unless confirmed) · team story facts · real photos of food and restaurant · GitHub username (optional) · repo link · live link
- Assumptions made by default:
  - Customer profile: option A (office workers and students, 18–35), chosen by the team.
  - Prices are as given by the team on 2 December 2026. Update them if they change.
  - The email address is team-owned and approved for public display.
  - Colours and fonts are suggestions for the team to review.
  - Could-Have items are built only after all Must and Should items pass testing.

## Appendix A — Kickoff Prompt for the AI Coding Agent (paste into Antigravity)
"You are building a one-page business landing page. Read the file PRD.md fully before doing anything. Follow it exactly: static HTML, CSS and JavaScript only, no frameworks, no back-end, no installs, no new features beyond the PRD. Do Phase 1 (Scaffold) only, then stop and show me the preview. Ask me before running any terminal command. If anything in the PRD is unclear, ask me instead of guessing."

Then, one phase at a time: "Now do Phase 2." / "Now do Phase 3." and so on.

## Appendix B — Backup Prompt for Google AI Studio
"Read the PRD below. Build this as plain HTML, CSS and JavaScript in exactly three files (`index.html`, `style.css`, `script.js`). Do not use React, Vue, Node or any build tool. Follow the scope in the PRD and add nothing extra. Show each file in a separate code block with its file name. [Paste the full PRD here]"
Then copy each file into the project folder and continue the build plan.
