# ELTRION TECH — Website

**Tagline:** Engineering Smarter Industry.  
Static multi-page website built with HTML5, CSS3, Bootstrap 5.3, and vanilla JavaScript for the US market. No build step or backend required.

## Folder Structure

```text
*.html     25 complete pages (root level)
assets/
  css/     variables.css, style.css, animations.css, responsive.css
  js/      main.js, slider.js, forms.js, filters.js
  images/  logo/, hero/, services/, products/, industries/, projects/, students/, team/
docs/
  image-prompts.md
sitemap.xml
robots.txt
```

## Visible Markers to Replace Before Launch

| Marker | Where Used | Replace With |
| --- | --- | --- |
| `[PHONE]` | Top bar, footer, contact, mobile bar | US business phone number (e.g., `(555) 123-4567`) |
| `[EMAIL]` | Top bar, footer, contact, privacy/terms | Business email address |
| `[ADDRESS]` | Footer, contact, schema, privacy | US street address, city, state, ZIP |
| `[BUSINESS_HOURS]` | Contact page, home contact panel | Business hours & time zone |
| `[DOMAIN]` | `sitemap.xml`, `robots.txt`, Open Graph, schema | Live domain (e.g., `https://example.com`) |

## Forms Setup & File Upload Limits

All forms submit via `fetch()` to the single `FORM_ENDPOINT` constant in `assets/js/forms.js` (compatible with Formspree or any JSON form endpoint).  
While `FORM_ENDPOINT` is empty, forms run in **Demo Mode** and display a clear notice without claiming submission succeeded.

- **File upload limits** (quote & service/repair forms): recommended max **10 MB** per file; accepted formats: PDF, PNG, JPG, JPEG, WEBP, STEP, DXF, DWG (configure matching limits on your Formspree/backend endpoint).

## Build Phases

- [x] Phase 1: Folder structure, variables, styles, JS utilities, shared header & footer
- [x] Phase 2: Home page & hero slider
- [x] Phase 3: Solutions and five division pages
- [x] Phase 4: Products, industries, projects
- [x] Phase 5: Student pages
- [x] Phase 6: Forms & remaining pages
- [x] Phase 7: Image prompts, SEO (`sitemap.xml`, `robots.txt`), and link check
