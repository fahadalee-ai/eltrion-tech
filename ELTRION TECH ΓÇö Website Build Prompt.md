# ELTRION TECH — Website Build Prompt

For Cursor or Google Antigravity · Static HTML, CSS, Bootstrap 5 · US market

## How to use

Put the logo at `assets/images/logo/logo.png`, open the empty project folder, paste everything from section 1 to the end, then run the phases in section 12 one at a time.

## 1. Role, goal and rules

You are a senior UI/UX designer and front-end developer. Build a complete, production-ready, multi-page static website for **ELTRION TECH**, an industrial automation, electronics and technology solutions business serving the United States.

**Tagline:** Engineering Smarter Industry.

**Audience:** plant and maintenance managers, engineers, system integrators, OEMs, workshops, technical organizations, and university and college students.

**Goals:** generate quote requests, consultation bookings, repair requests and student project inquiries.

**Rules**

- Use only HTML5, CSS3, Bootstrap 5.3 and vanilla JavaScript. No React, no build step, no backend.
- Use US English, USD and US date and phone formats.
- No lorem ipsum, empty links or placeholder pages. Every button must lead somewhere real.
- Do not invent clients, testimonials, statistics, certifications, years of experience, partner logos or prices. Where business data is missing, use a visible marker such as `[PHONE]`, `[EMAIL]` or `[ADDRESS]` and list all markers in `README.md`.
- Use the supplied logo exactly as it is. Never redraw, recolor or distort it.

## 2. Brand system

Define these as CSS variables in `variables.css` and use no other brand colors.

| Variable | HEX | Use |
| --- | --- | --- |
| --navy | #14243A | Headings, header, footer, dark sections |
| --electric | #168BCB | Primary buttons, links, icons |
| --cyan | #48B8EE | Highlights, hover states, accents on navy |
| --white-industrial | #F2F4F7 | Page and alternate section backgrounds |
| --steel | #8994A3 | Borders, dividers, decorative detail |

**Readability:** body text is navy on light backgrounds and #F2F4F7 on navy. Do not use steel grey or cyan for small text on light backgrounds. Buttons with electric blue backgrounds use large bold navy or white text only where contrast passes WCAG 2.1 AA; otherwise use a navy button.

**Typography (Google Fonts):** Space Grotesk for headings, Inter for body. Body 16–18px, line height 1.65, paragraph width under 70 characters.

**Style:** premium industrial technology. Large photography, numbered service cards \[01\]–\[05\], thin blueprint grid lines, angled section dividers, generous spacing, 8px corner radius.

**References for layout and energy only:** https://demo2.wpopal.com/mechorix/ (industrial hero, numbered solutions, industries, case study cards) and https://solar-nextjs.vercel.app/ (hero slider, service cards, appointment section, FAQ). Do not copy their text, images, code or logos.

## 3. Folder structure

```
eltrion-tech/
  index.html
  about.html
  solutions.html
  industrial-automation.html
  electrical-control-systems.html
  electronics-embedded.html
  iot-smart-technology.html
  engineering-services.html
  products.html
  product-details.html
  industries.html
  projects.html
  project-details.html
  student-projects.html
  student-project-details.html
  resources.html
  article-details.html
  faq.html
  contact.html
  request-quote.html
  service-request.html
  thank-you.html
  privacy-policy.html
  terms.html
  404.html
  assets/
    css/  variables.css  style.css  animations.css  responsive.css
    js/   main.js  slider.js  forms.js  filters.js
    images/  logo/  hero/  services/  products/  industries/  projects/  students/  team/
  docs/  image-prompts.md
  README.md
```

All HTML files stay in the root. All CSS and JavaScript stay in their folders. Use relative paths and lowercase hyphenated file names.

## 4. Shared components

**Top bar:** phone, email, service area (United States), social icons.

**Header:** sticky, logo left, menu: Home, About, Solutions (mega menu with the five divisions), Products, Industries, Projects, Student Projects, Resources, Contact. Button: **Request a Quote**. Mobile uses an offcanvas menu. Highlight the active page.

**Page banner (inner pages):** image with navy overlay, page title, short intro, breadcrumb.

**CTA band:** “Have a technical challenge? Let’s engineer the solution.” Buttons: **Request a Quote** and **Book a Consultation** (contact.html).

**Footer:** logo, short company summary, division links, company links, contact details, newsletter form, Privacy Policy, Terms, copyright with automatic year.

**Floating actions:** back to top and a quick inquiry button. On mobile, a bottom bar with **Call** and **Get a Quote**.

Header and footer markup must be identical on every page and written directly in the HTML so the site works when opened from a local folder.

## 5. Home page (index.html)

1. **Hero slider** (Bootstrap carousel, fade with slow Ken Burns zoom, staggered text entry, 6s autoplay, arrows, progress indicators, pause button, swipe support):
   - “Automate with Confidence” — PLCs, HMIs, VFDs and motor control. Buttons: Explore Automation / Request a Quote.
   - “Control Panels Built Around Your Machine” — design, assembly and wiring. Buttons: View Control Systems / Book a Consultation.
   - “Connect Your Equipment. See Your Data.” — IoT monitoring. Buttons: Discover IoT / Talk to an Engineer.
   - “From Idea to Working Prototype” — embedded systems and student projects. Buttons: Student Projects / Start Your Project.
2. **Quick action strip:** Source a Component, Request a Repair, Book a Consultation, Student Project Help.
3. **About preview:** two overlapping images, summary of the business, four strengths, button **About ELTRION TECH**.
4. **Five divisions:** numbered cards with image, icon, description, four bullets, **Learn More**.
5. **Featured products:** PLCs, HMIs, VFDs, sensors, controllers, development boards.
6. **How we work:** animated timeline: Consult, Design, Build, Test, Support.
7. **Industries:** hover-reveal image tiles.
8. **Why ELTRION TECH:** reliable products, engineering support, one platform, lifecycle assistance.
9. **Student spotlight:** split section with image, “Build Your University or College Project With Engineers”, three tracks, button **Get Project Support**.
10. **Sample solutions:** three cards clearly labeled “Concept Project”.
11. **FAQ preview:** five-question accordion.
12. **Consultation form** beside a contact panel, then the CTA band.

## 6. Division pages

Each of the five pages contains: banner, overview (two or three real paragraphs), service or product cards, benefits, typical applications, five-step process, technology list, four FAQs, a short inquiry form with the division preselected, related divisions and the CTA band.

| Page | Content to cover |
| --- | --- |
| industrial-automation.html | PLCs, HMIs, VFDs, sensors, controllers, motor control systems, PLC programming, process control, production efficiency |
| electrical-control-systems.html | Control panel design, development, assembly, wiring, MCC and VFD panels, documentation, testing, safe and organized machine operation |
| electronics-embedded.html | Electronic components, microcontrollers, development boards, PCB prototyping, firmware, testing, product development |
| iot-smart-technology.html | Connected devices, industrial sensors, gateways, remote monitoring, data acquisition, dashboards, alerts |
| engineering-services.html | Technical assistance, troubleshooting, system upgrades, diagnostics, electronic repair, installation, preventive maintenance |

`solutions.html` introduces all five with a comparison of which problem each one solves.

## 7. Other pages

- **about.html:** story, mission, vision, values, engineering approach, who we support, team role cards without invented names.
- **products.html:** search and category filters (PLC, HMI, VFD, Sensors, Controllers, Motor Control, Components, Development Boards). At least 12 generic products with no third-party brands or prices. Button: **Request Price**.
- **product-details.html:** gallery, description, key specifications table marked as sample, applications, datasheet request, quote form, related products. Read `?id=` and load matching data from a JavaScript object, with a sensible default.
- **industries.html:** Manufacturing, Food and Beverage, Packaging, Water Treatment, Warehousing, Agriculture, Energy, Education. For each: challenges, how ELTRION TECH helps, CTA.
- **projects.html** and **project-details.html:** filterable concept projects with challenge, approach, components, expected outcome. Label every one as a concept.
- **resources.html** and **article-details.html:** six short articles (PLC basics, choosing a VFD, sensor types, panel maintenance, IoT monitoring, picking a capstone topic), with one full article template filled in.
- **faq.html:** at least 20 questions grouped by Products, Services, IoT, Students, Orders and Support.
- **contact.html:** form, contact cards, business hours marker, map placeholder.
- **privacy-policy.html** and **terms.html:** readable drafts, including a section for California residents, marked “Have an attorney review before launch”.
- **thank-you.html** and **404.html:** friendly message with links back.

## 8. Student projects section

**student-projects.html** targets US university and college students.

- Hero: “Turn Your Capstone Idea Into Working Hardware.”
- Categories with filters: Industrial Automation, Electrical and Control, Electronics, Embedded Systems, IoT, Robotics.
- At least 12 ideas, each with difficulty, skills, main components and estimated duration. Examples: PLC conveyor sorter, VFD motor speed control, IoT energy meter, smart irrigation, predictive vibration monitor, RFID access system.
- Support tracks: **Project Kit and Mentoring**, **Design and Prototype Support**, **Complete Project Development** (working prototype, code, wiring diagrams, documentation and a walkthrough so the student understands the build).
- Process: Share requirements, Proposal, Design, Build, Test, Handover and training.
- Academic integrity notice: “Students are responsible for following their school’s rules on outside assistance and for disclosing support where required.”
- Buttons: **Start Your Project**, **Book a Free Intro Call**, **Ask About Group Projects**.

**student-project-details.html:** overview, learning outcomes, block diagram built with HTML and CSS, component list, deliverables, timeline, FAQ and inquiry form.

## 9. Online forms

| Form | Fields |
| --- | --- |
| Quote | Name, company, email, phone, state (all US states), division, product or service, quantity, budget range, timeline, details, file upload |
| Consultation | Name, email, phone, topic, preferred date and time, time zone, message |
| Service or repair | Contact details, equipment type, manufacturer, model, fault description, urgency, site state, photo upload |
| Student project | Name, email, university or college, program, year, category, idea, deadline, budget range, group size, support track, school rules acknowledgment |
| Contact | Name, email, phone, subject, message |
| Newsletter | Email and consent |

Use labels on every field, Bootstrap validation, inline errors, required consent, a honeypot field, loading and success states. Submit with `fetch` to a single `FORM_ENDPOINT` constant in `forms.js` (compatible with Formspree). While it is empty, show a clear “Demo mode: form not connected” message and never claim the message was sent. Document file upload limits in the README.

## 10. Images

If an image generation tool is available (for example in Antigravity), generate every image and save it in the matching folder. If not, write one prompt per image with file name and size in `docs/image-prompts.md`, and use branded gradient placeholders with the same file names.

**Base style for every prompt:** “Photorealistic commercial photography, modern American industrial facility, navy and electric blue lighting accents, sharp detail, natural skin and hands, no text, no logos, no watermarks.”

**Required set:** 4 hero slides (2400×1350), 5 division images, 12 products on clean light backgrounds, 8 industries, 6 concept projects, 6 student scenes, about and article images. Export WebP, keep heroes under 300 KB and other images under 150 KB, add width, height and descriptive alt text.

## 11. Motion, responsiveness and quality

- AOS or IntersectionObserver reveals, card lift and image zoom on hover, button shine, timeline line draw, subtle circuit-line hero accent.
- Respect `prefers-reduced-motion`; stop autoplay and parallax for those users.
- Test at 360, 576, 768, 992, 1200 and 1440px. No horizontal scrolling. Tap targets at least 44px.
- WCAG 2.1 AA: semantic HTML, skip link, keyboard access, visible focus.
- SEO: unique title and meta description per page, one H1, Open Graph tags, Organization schema, `sitemap.xml` and `robots.txt` with a domain marker.
- Performance: lazy loading below the fold, deferred scripts, Lighthouse target 90+.

## 12. Build phases

Stop after each phase, list the files changed and wait for approval.

1. Folder structure, variables, styles, header, footer.
2. Home page and hero slider.
3. Solutions and five division pages.
4. Products, industries, projects.
5. Student pages.
6. Forms, remaining pages.
7. Images, responsive fixes, accessibility and link check.

**Done when:** every page listed exists with full content, every link works, forms validate, the slider works on touch and keyboard, there are no console errors, and the README lists all markers and setup steps.
