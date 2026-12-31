# Frankie's Lunches

Landing page for a fictional lunch spot, built with Next.js, TypeScript and Tailwind CSS around an interactive 3D lunch box. Drag the box to turn it, click it to lift the lid and see what's inside.

**[Live demo](https://goldipl.github.io/frankies-lunches/)**

![Hero with the closed 3D lunch box](docs/screenshots/hero.jpg)

## Contents

- [Screenshots](#screenshots)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [How the 3D box works](#how-the-3d-box-works)
- [Design](#design)
- [Accessibility and performance](#accessibility-and-performance)
- [Customising](#customising)
- [Limitations](#limitations)
- [Commit messages](#commit-messages)
- [Credits](#credits)

## Screenshots

**The box, open**

![Hero with the box open, showing a burger, fries and salad](docs/screenshots/box-open.jpg)

**Menu**

![Menu list with the chosen dish's photo beside it](docs/screenshots/menu.jpg)

**Our day**

![Timeline from the bread delivery to selling out](docs/screenshots/day.jpg)

**Team orders**

![Slider for the number of people, with a box for each](docs/screenshots/teams.jpg)

**Bag**

![Bag drawer with two dishes and a total](docs/screenshots/bag.jpg)

**Mobile**

<p>
  <img src="docs/screenshots/mobile-hero.jpg" alt="Hero on a phone" width="300">
  <img src="docs/screenshots/mobile-menu.jpg" alt="Menu on a phone" width="300">
</p>

## Features

### 3D lunch box

- Spins into place on load, then floats gently and follows the pointer.
- Turns by dragging, with a mouse or a finger, and eases back when released.
- Opens and closes with a click on the box or with the button in the hero.
- Holds a burger, fries and a salad in separate compartments.

### Page sections

| Section | What's in it |
| --- | --- |
| Hero | Full-width headline with the 3D box on a plate. Opening the box shows what's inside and lets you add it to the bag |
| Menu | Six dishes as a list. The chosen one expands and shows its photo |
| Our day | Four times of day, from the bread delivery to selling out |
| Teams | Slider for 4 to 40 people, with a starting price |
| Kitchens | Three locations with addresses, opening hours and delivery services |
| Footer | Phone number and email address |

### Bag

- Add dishes from the menu, change quantities and see a running total.
- The item count shows in the header.
- Opens as a side drawer that closes with Escape, the close button or a click outside.

## Tech stack

| Tool | Used for |
| --- | --- |
| [Next.js 16](https://nextjs.org) | App Router, static rendering, image and font optimisation |
| [React 19](https://react.dev) | UI |
| [TypeScript](https://www.typescriptlang.org) | Types |
| [Tailwind CSS 4](https://tailwindcss.com) | Styling, with theme colours defined in CSS |
| [Three.js](https://threejs.org) | 3D rendering |
| [React Three Fiber](https://r3f.docs.pmnd.rs) and [drei](https://github.com/pmndrs/drei) | Three.js as React components, studio lighting |
| [Lucide](https://lucide.dev) | Icons |

## Getting started

You need Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm start` | Serves the production build |
| `npm run lint` | Runs ESLint |

No environment variables are required.

### Deployment

Every push to `master` builds a static version and publishes it to [GitHub Pages](https://goldipl.github.io/frankies-lunches/) through `.github/workflows/nextjs.yml`.

The site lives in a subfolder there, so import images from `assets/images` instead of typing their paths. Next.js then adds the subfolder for you.

**Fonts fail to download with a certificate error?** Some networks and antivirus tools use their own certificates, which Node.js doesn't trust by default. Tell it to use the system ones:

```powershell
# PowerShell
$env:NODE_USE_SYSTEM_CA=1; npm run dev
```

```bash
# macOS and Linux
NODE_USE_SYSTEM_CA=1 npm run dev
```

## Project structure

```
app/
  layout.tsx          Fonts, metadata and the bag provider
  page.tsx            Page sections and their copy
  globals.css         Theme colours and base styles
components/
  Header.tsx          Navigation, mobile menu and bag button
  Hero.tsx            Headline, 3D box and its contents
  MenuPicker.tsx      Dish list and photos
  TeamOrder.tsx       Team size slider and price
  LunchBoxScene.tsx   Canvas, lighting, dragging and lid animation
  LunchBoxFood.tsx    Burger, fries, salad and dividers
  BagProvider.tsx     Bag state and drawer
  AddToBag.tsx        Add button on each dish
  Logo.tsx            Wordmark
lib/
  boxGeometry.ts      Tray, lid and sleeve geometry
  sleeveArt.ts        Sleeve artwork, including the burger mascot
  data.ts             Dishes, prices and locations
assets/images/        Photos used on the page
docs/screenshots/     Images in this README
```

## How the 3D box works

The box is generated in code, so there are no model, texture or HDR files to download.

1. **Shape.** `boxGeometry.ts` draws a side profile for the tray and another for the lid, then sweeps each around a rounded rectangle. The tray's ribs come from a small wave added to its outer wall.
2. **Sleeve.** The paper band reuses the lid's profile, pushed slightly outwards, so it follows every curve of the lid.
3. **Artwork.** `sleeveArt.ts` draws the logo, checks and mascot on a 2D canvas with the page's own fonts. The canvas becomes the sleeve's texture.
4. **Food.** Everything inside is built from simple shapes. A seeded random generator places the fries and leaves, so they land in the same spot on every visit.
5. **Light.** One directional light casts the shadow, and three light panels provide the soft reflections.
6. **Movement.** Rotation and lid position ease towards their targets on every frame, whatever the frame rate.

## Design

| Colour | Hex | Tailwind name |
| --- | --- | --- |
| Tomato | `#c5121d` | `tomato` |
| Deep tomato | `#8f0912` | `tomato-deep` |
| Mustard | `#f7b733` | `mustard` |
| Cream | `#fbf4e8` | `cream` |
| Ink | `#1e1311` | `ink` |

Shrikhand is the display font, used for the logo, headings and dish names. Hanken Grotesk covers everything else.

## Accessibility and performance

- With reduced motion turned on, the box doesn't spin in, float or follow the pointer, and the lid opens without animation.
- The box can be opened from the keyboard with the hero button.
- Icon buttons have labels, photos have alt text and keyboard focus is clearly visible.
- The 3D code loads separately from the rest of the page, and only in the browser.
- Rendering pauses while the hero is off screen, and pixel density is capped at 1.75.
- The page is prerendered as static HTML.

## Customising

| To change | Edit |
| --- | --- |
| Dishes, prices and locations | `lib/data.ts` |
| Headline | `components/Hero.tsx` |
| Other copy, delivery services and footer contacts | `app/page.tsx` |
| Phone number in the bag and team order | `components/BagProvider.tsx`, `components/TeamOrder.tsx` |
| Colours | `app/globals.css` |
| Colours and text on the sleeve | `lib/sleeveArt.ts` |
| Box proportions | `lib/boxGeometry.ts` |
| Resting angle of the box | `REST` in `components/LunchBoxScene.tsx` |

## Limitations

- There is no backend or online checkout. The bag ends with a phone link.
- The bag is kept in memory, so it empties when the page reloads.
- Business details, prices and delivery services are placeholders.

## Commit messages

This project uses [Conventional Commits](https://www.conventionalcommits.org), for example:

```
feat: add vegetarian dishes to the menu
fix: keep the lid below the navigation
docs: update screenshots
```

## Credits

Photos from [Unsplash](https://unsplash.com). Fonts from [Google Fonts](https://fonts.google.com).
