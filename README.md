# TechProviders — Website Documentation

## Overview
A single-page static website for **TechProviders**, a developer group that helps growing businesses (hotels, restaurants, retail, services) across India adopt technology. Hosted on **GitHub Pages** — no server, no backend required.

---

## Tech Stack
| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, Grid, Flexbox) |
| Interactivity | Vanilla JavaScript (ES2020, no frameworks) |
| Font | [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts |
| Contact Form | [Web3Forms](https://web3forms.com) API |
| Hosting | GitHub Pages |

---

## File Structure
```
tech_providers/
├── index.html          ← entire page structure & content
├── css/
│   └── styles.css      ← all styling, variables, responsive rules
├── js/
│   └── main.js         ← nav, animations, form, filter logic
└── README.md
```

---

## Color Palette

| Role | Name | Hex |
|---|---|---|
| Page background | Deep Navy | `#080D1A` |
| Section background (alt) | Dark Blue | `#0E1629` |
| Primary accent | Electric Blue | `#3B82F6` |
| Secondary accent | Purple | `#7C3AED` |
| Highlight / CTA | Amber Gold | `#F59E0B` |
| Success / Green | Emerald | `#10B981` |
| Info | Teal | `#06B6D4` |
| Error / Warning | Red | `#EF4444` |
| Body text | Light Grey | `#E2E8F0` |
| Muted text | Slate | `#94A3B8` |
| Card / Border | White 8% | `rgba(255,255,255,0.08)` |

Gradients used throughout: **Blue → Purple** (`#3B82F6` → `#7C3AED`)

All colors are defined as CSS custom properties in `styles.css` under `:root {}` for easy global changes.

---

## Logo
- **Type:** Inline SVG (no external image file)
- **Mark:** Two stacked squares (blue `#3B82F6` + purple `#7C3AED`) with a blue-to-purple gradient rectangle beneath — represents modular, connected digital building blocks
- **Wordmark:** `Tech` in white + `Providers` in blue (`#3B82F6`), Inter 800 weight
- **Location:** Defined directly in `index.html` inside `<nav>` and `<footer>` — just copy the SVG block if you need it elsewhere
- **No separate logo file** — SVG is self-contained in the HTML

---

## Page Sections (top to bottom)

| # | Section | ID |
|---|---|---|
| 1 | Sticky Navigation | `#nav` |
| 2 | Hero + Stats counter | `#home` |
| 3 | Industry marquee ticker | *(no ID)* |
| 4 | Services — 6 cards | `#services` |
| 5 | Why Us — 3 pillars | `#why-us` |
| 6 | Portfolio / Success Stories | `#work` |
| 7 | Our Process — 4 steps | `#process` |
| 8 | Testimonials — 6 cards | `#testimonials` |
| 9 | CTA Banner | *(no ID)* |
| 10 | Contact Form | `#contact` |
| 11 | Footer | *(no ID)* |

---

## Contact Form — Web3Forms
- **Provider:** [web3forms.com](https://web3forms.com) — free, no backend needed
- **How it works:** Form submits via `fetch()` to Web3Forms' server → they email the enquiry to your Gmail
- **Access Key:** `5cb1287a-bfc6-42e2-850f-2d260faa70d2`
  *(Keep this private — do not share publicly. Free tier: 250 submissions/month)*
- **Receiving inbox:** `techproviders.2@gmail.com`
- **Email validation:** Double-entry confirm field with live match checking; form is blocked from submitting if emails don't match
- **Key set in:** `js/main.js` → inside the `contactForm` submit handler

### To change the receiving email
1. Log in at web3forms.com with the registered email
2. Update the destination, or generate a new access key for the new email
3. Replace the key value in `js/main.js`

---

## Direct Contact Links
- **Phone:** `<a href="tel:+916394850257">` — opens dialer on mobile, call app on desktop
- **Email:** `<a href="mailto:techproviders.2@gmail.com">` — opens email client directly

---

## Key JavaScript Features (`js/main.js`)
| Feature | How |
|---|---|
| Sticky nav blur | `scroll` event + `.scrolled` class |
| Mobile hamburger menu | Toggle `.open` class on nav links |
| Scroll reveal animations | `IntersectionObserver` on `.reveal` elements |
| Animated stat counters | `IntersectionObserver` + `requestAnimationFrame` easing |
| Portfolio filter | `data-category` attribute + `.hidden` class toggle |
| Email match validation | Live `input` event on both email fields |
| Contact form submission | `fetch()` POST to Web3Forms API |
| Active nav highlighting | `IntersectionObserver` on `<section>` elements |

---

## Deploying to GitHub Pages
1. Create a GitHub repository (e.g. `techproviders-site`)
2. Push all files (`index.html`, `css/`, `js/`, `README.md`) to the `main` branch
3. Go to **Settings → Pages → Source: Deploy from branch → main → / (root)**
4. Site goes live at `https://yourusername.github.io/techproviders-site`

> **Custom domain:** In Pages settings, add your domain under "Custom domain" and add a `CNAME` DNS record pointing to `yourusername.github.io`

---

## Common Content Updates

### Change a stat number (hero)
In `index.html`, find `data-target="15"` (or 10, 2, 100) and change the number.

### Add / edit a portfolio project
Each project card in `index.html` has `data-category="..."` (values: `chatbot`, `website`, `app`, `qr`, `enterprise`). Copy an existing `.project-card` block and update the content.

### Add a new testimonial
Copy any `.testimonial-card` block in `index.html` and update the quote, name, initials, and avatar gradient.

### Change brand name
Search and replace `TechProviders` across `index.html` — appears in `<title>`, nav, footer, and meta description.

### Change accent colors
Edit the CSS variables in `styles.css` under `:root {}`. Changing `--blue` and `--purple` updates gradients, buttons, and glows site-wide.
