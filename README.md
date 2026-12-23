# FASADO

A Polish-language landing page for a fictional façade and insulation contractor serving Warsaw and the surrounding Mazovia region. Homeowners can explore six residential projects, see how an insulated wall is assembled and estimate the cost of work on their own home.

Design and development by [Przemysław Abramowicz](https://abramowicz.dev).

## Tech stack

<p>
  <img src="https://api.iconify.design/logos/react.svg" alt="" height="22" align="middle" />&nbsp;<strong>React 19</strong>&emsp;
  <img src="https://api.iconify.design/logos/typescript-icon.svg" alt="" height="22" align="middle" />&nbsp;<strong>TypeScript 7</strong>&emsp;
  <img src="https://api.iconify.design/logos/vitejs.svg" alt="" height="22" align="middle" />&nbsp;<strong>Vite 8</strong>&emsp;
  <img src="https://api.iconify.design/logos/sass.svg" alt="" height="22" align="middle" />&nbsp;<strong>Sass</strong> (SCSS)
</p>
<p>
  <img src="https://api.iconify.design/simple-icons/gsap.svg?color=%23117256" alt="" height="22" align="middle" />&nbsp;<strong>GSAP 3</strong> (ScrollTrigger, SplitText)&emsp;
  <img src="https://api.iconify.design/simple-icons/lucide.svg?color=%23f56565" alt="" height="22" align="middle" />&nbsp;<strong>Lucide</strong>&emsp;
  <img src="https://api.iconify.design/logos/playwright.svg" alt="" height="22" align="middle" />&nbsp;<strong>Playwright CLI</strong>&emsp;
  <img src="https://api.iconify.design/logos/prettier.svg" alt="" height="22" align="middle" />&nbsp;<strong>Prettier</strong>
</p>

## Preview

![FASADO desktop homepage with interactive markers on a timber soffit and a white rendered façade](docs/screenshots/desktop-preview.png)

[Full desktop page](docs/screenshots/desktop.jpg) · [Mobile preview](docs/screenshots/mobile-preview.png) · [Full mobile page](docs/screenshots/mobile.jpg)

## Interactive features

- **Façade details.** Select a marker on any of the three opening photographs to identify a material or construction detail. The markers follow the photograph as the crop changes across screen sizes.
- **Insulation cross-section.** An interactive SVG separates an external thermal insulation composite system (ETICS) into six layers. Select a layer to learn what it does, from the structural wall to the finish coat. The diagram is illustrative and the layers are drawn out of scale.
- **Cost calculator.** Enter a façade area between 50 and 500 m², select one of four services and choose the number of storeys. Insulation work also includes a choice of material and thickness. The calculator updates the price range per square metre and the total in PLN.
- **Project inquiry.** Select **Poproś o dokładną wycenę** to copy the estimate and selected options into the contact form. The form validates entries in the browser, displays a demo confirmation and clears the fields. It never sends or stores submissions.

The company, contact details, projects, testimonials and rates are fictional. Use sample data when trying the form.

## Project structure

| Path                                                               | Responsibility                                                          |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| [index.html](index.html)                                           | Document language, metadata, Open Graph preview and indexing directives |
| [src/main.tsx](src/main.tsx)                                       | Page composition and shared inquiry state                               |
| [src/layout.tsx](src/layout.tsx), [src/ui.tsx](src/ui.tsx)         | Navigation, mobile menu, footer, responsive images and shared controls  |
| [src/intro.tsx](src/intro.tsx)                                     | Hero slider, material markers, statistics and company introduction      |
| [src/showcase.tsx](src/showcase.tsx)                               | Services, project gallery, lightbox, testimonials and FAQ               |
| [src/technical.tsx](src/technical.tsx)                             | Interactive ETICS diagram and work timeline                             |
| [src/quote.tsx](src/quote.tsx)                                     | Cost calculation, inquiry form and validation                           |
| [src/data/](src/data/)                                             | Project descriptions, services, testimonials, FAQ and pricing rules     |
| [src/motion.ts](src/motion.ts), [src/styles.scss](src/styles.scss) | Scroll animations and entry point for the SCSS partials                 |
| [public/](public/)                                                 | Logo, favicon, responsive photographs and social preview                |

## Local development

Use Node.js 24 and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173/) or the address printed by Vite. To check TypeScript and preview the production build, run

```sh
npm run build
npm run preview
```

The [production preview](http://localhost:4173/) serves the generated `dist/` directory. The demo runs without an API, database or environment variables.

## Editing the project

### Pricing

Edit [src/data/rates.ts](src/data/rates.ts) to change base rates, material and thickness surcharges, storey multipliers or the estimate margin. Keep insulation first in `jobs` because the calculator uses index `0` to enable the two insulation options.

The calculator adds the relevant surcharges to the base rate, applies the storey multiplier and then applies the margin. It rounds both ends of the range to whole PLN per square metre before multiplying by the area.

With the default settings, **180 m²** of 20 cm graphite polystyrene insulation on a two-storey home gives **237–289 PLN/m²**, or **42,660–52,020 PLN** in total.

### Photography and styling

The first three entries in [src/data/projects.ts](src/data/projects.ts) also appear in the hero. When replacing or reordering them, update the matching `details` entries in [src/intro.tsx](src/intro.tsx). Each marker uses horizontal and vertical percentages of the original photograph, followed by its Polish label.

Adjust the image crops in [src/_hero.scss](src/_hero.scss) and the shared palette, typography and spacing in [src/_base.scss](src/_base.scss).

## Static hosting

For Vercel, use the Vite preset, `npm run build` as the build command and `dist` as the output directory. Other static hosts can serve the contents of `dist/` at the site root.

For an absolute Open Graph image URL, set `SITE_URL` to the final HTTPS origin in the build environment. [vite.config.js](vite.config.js) falls back to `VERCEL_PROJECT_PRODUCTION_URL`, then `VERCEL_URL`. Without any of these values, the image path remains `/images/social.jpg`.

The site uses `noindex,nofollow` because it is a portfolio demonstration.

## Accessibility and performance

The page includes a skip link, visible keyboard focus and inline validation errors. The lightbox supports arrow keys, Escape and touch swipes. The insulation diagram has numbered controls for keyboard users. The site respects the system’s reduced-motion preference.

The first hero image loads at high priority. Other photographs use native lazy loading and responsive WebP files at 640, 1200 and 1920 px. Vite bundles Manrope and IBM Plex Mono locally through Fontsource.

## Verification

- TypeScript and the Vite production build passed.
- Playwright checks in Microsoft Edge covered layouts from 320 to 1920 px, mobile navigation, gallery controls, touch gestures, calculator totals and the demo inquiry flow.
- All six material markers were checked at 320, 390, 768, 1280 and 1440 px. Each label stayed within the photograph and closed with Escape.

## Image credits

The 12 photographs come from Unsplash. [IMAGE_CREDITS.md](IMAGE_CREDITS.md) lists the local filenames, photographers, original photo pages and license details.
