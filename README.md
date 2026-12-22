# NEXORA — Global Money Services website

Static site: 30 pages (German at `/`, English `/en/`, Arabic `/ar/`). No server or database.

## Publish
Upload the **contents of `dist/`** to any web host.

## Edit
1. Fill in `site.config.js` (contact data, hours, map, services, legal fields, domain).
2. `npm install` then `npm run build`.
Texts: `src/i18n.js` · legal texts: `src/legal.js` · design: `src/styles.css`.

## Before going live
- [ ] Contact data, address, hours, domain in `site.config.js`
- [ ] Impressum and Datenschutzerklärung completed and checked by a lawyer
- [ ] Confirm each provider is offered; set unused ones to `false`
- [ ] Confirm your agent agreements allow the logos; use the files from each provider's agent portal
      (the supplied MoneyGram logo appears to be an older version)
- [ ] Confirm your agent registration for money remittance (ZAG / BaFin register)
- [ ] Replace illustrative photos with real agency and team photos
- [ ] Have a native speaker check the Arabic and German copy

## Technical notes
- Built as static HTML + TypeScript-free JavaScript (Three.js, GSAP/ScrollTrigger, Lenis) instead of
  Next.js/React; Tailwind and Framer Motion are not used.
- The 3D globe falls back to the Earth video on weak devices or without WebGL; reduced-motion users get a still view.
- Contact form: without `formEndpoint` it opens the visitor's e-mail app. If you add an endpoint
  (form service or own server), name that processor in the privacy policy.
- Google Maps loads only after a click or stored consent.
- Without `siteUrl`, canonical tags are omitted and `sitemap.xml` holds a placeholder domain.
- Media: supplied Earth video and photos. Gold particles are generated in code.
