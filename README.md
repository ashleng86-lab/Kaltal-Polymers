# Kaltal Polymers — Static Single-Page Site

This repository contains a responsive static single-page website for Kaltal Polymers. It's built with plain HTML, CSS, and JavaScript and is ready to be hosted on GitHub Pages or any static host.

What's included
- index.html — the single page with sections: Home (hero), About, Products, Services, Industries, Request a Quote / Contact.
- css/style.css and css/responsive.css — styling and responsive rules.
- js/script.js — mobile nav, smooth scroll, and contact form (mailto) handling.
- images/ — placeholder image paths (add your own images here).
- README.md, LICENSE, .gitignore

Getting started
1. Replace placeholder images in `images/`:
   - images/logo.png — your logo
   - images/hero-banner.jpg — hero banner (recommended: photo of white polymer pellets in a modern facility)
   - images/products/* — product thumbnails

2. Contact form:
   - The form uses the visitor's email client (mailto) to compose the enquiry to `Kaltalenterprises@gmail.com`. If you prefer a server-based form handler (Formspree, Netlify Forms), tell me and I will switch the form to POST to that service.
<img width="1254" height="1254" alt="image" src="https://github.com/user-attachments/assets/66487153-99ff-41cf-8e42-91aa99194f04" />

3. Serve locally:
   - You can open `index.html` directly in a browser, or use a static server:
     - Python 3: `python -m http.server 8000`
     - Node (serve): `npx serve`

4. Deploy to GitHub Pages:
   - The site can be hosted from the default branch (main) in repository settings > Pages.
   - Optionally add a `CNAME` file for a custom domain.

Customization
- Colors: primary (Royal Blue #0057B8) is in `css/style.css` as `--accent`.
- Font: swap the Google Fonts link in `index.html`.
- Add SEO meta tags and analytics as needed.

License
This project is provided under the MIT License. See LICENSE.
