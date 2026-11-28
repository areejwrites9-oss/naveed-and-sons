# Naveed Sons Enterprises: React website

Vite + React + React Router. Design: "D · Skyline Navy", expanded to four pages.

## Run it
```
npm install
npm run dev        # local preview at http://localhost:5173
npm run build      # finished site goes into the dist/ folder
```
Upload the contents of `dist/` to your hosting (GitHub Pages, cPanel, Netlify...).
Pages use `#/` links (HashRouter), so they work on any host with no extra setup.

## Add your pictures
Put JPG files in `public/images/` (names are listed in `public/images/README.txt`):
hero, manufacturing, supply, plumbing, about, product-fittings, product-sanitary, product-safety.
A missing picture shows a blue gradient.

## Edit content
- `src/data/company.js`   phone, WhatsApp, email, address, LinkedIn, owners, clients, menu links
- `src/data/content.js`   service cards, expertise, about text, values
- `src/data/products.js`  full product catalogue (add or remove items)
- `src/styles/variables.css`   colours, fonts, spacing for the whole site

## 3D Experience & Swapping the 3D Model

- **Hero 3D Object (`src/components/3d/Model.jsx`)**: By default, the site renders a procedural PLASTAFIT UPVC/CPVC valve & flanged pipe manifold assembly with zero external asset dependencies.
  To swap it for your own compressed `.glb` model:
  1. Compress your model with Draco (e.g. `npx gltf-transform optimize input.glb public/models/hero.glb --compress draco`).
  2. Put the file at `public/models/hero.glb`.
  3. Open `src/components/3d/Model.jsx` and change `export const HERO_MODEL_URL = null` to:
     `export const HERO_MODEL_URL = `${import.meta.env.BASE_URL}models/hero.glb``
- **Showcase 3D Models (`src/components/3d/ShowcaseModels.jsx`)**: Update `SHOWCASE_MODEL_URLS` (`plastafit`, `sanitary`, `safety`) with `.glb` paths in `public/models/` to replace any showcase product model.

## Folder structure
```
src/
  main.jsx                     starts the app (router + global styles)
  App.jsx                      loading screen, custom cursor, Lenis, routes
  pages/
    Home.jsx  About.jsx  Products.jsx  Contact.jsx  NotFound.jsx
  components/
    3d/        Scene.jsx  Model.jsx  ShowcaseModels.jsx  ProductStage3D.jsx
               Lighting.jsx  LoadingScreen.jsx  WebGLErrorBoundary.jsx
    layout/    Navbar.jsx  Footer.jsx  ScrollToTop.jsx
    sections/  Hero.jsx  Services.jsx  AboutIntro.jsx  Expertise.jsx
               FeaturedProducts.jsx  Clients.jsx  CallToAction.jsx  PageHero.jsx
    ui/        Button.jsx  Icon.jsx  Img.jsx  Reveal.jsx  SectionHeading.jsx  CustomCursor.jsx
  hooks/       useWebGL.js  useReducedMotion.js  useDeviceQuality.js  useLenis.js
               useTilt.js  useReveal.js  useScrolled.js  usePageTitle.js
  data/        company.js  content.js  products.js
  styles/      variables.css  base.css
```
Each component has its own `.css` file next to it.

## Features
- Sticky navbar that turns solid on scroll, mobile menu, active page highlight
- Scroll animations (respect "reduce motion" setting)
- Products page: live search and category tabs, deep links like `#/products?cat=safety`
- Contact page: form that opens WhatsApp or the email app with the message filled in, Google Map
- Page titles per page, skip link, keyboard focus styles, responsive layout
