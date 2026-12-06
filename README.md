# The Corridor Bistro (TCB): website

React + Vite. It has a scroll-driven CSS 3D photo-tunnel hero, a page-turn menu book, ambience, gallery and visit/contact sections.

## Run & deploy
```bash
npm install
npm run dev        # local dev at http://localhost:5173
npm run build      # production build -> dist/
```
**Vercel:** push the folder to GitHub, then go to vercel.com, choose New Project and import the repo. Vercel detects Vite on its own (`vercel.json` is included). You can also run `npx vercel` from this folder.

## Editing content
All text, links, hours, ratings and image paths are in **`src/config.js`**. Lines tagged `// PLACEHOLDER` were not supplied and need replacing before launch:
- Menu chapter titles and blurbs (add real dish names to each page's `items: []`)
- Story and ambience copy (written only from the supplied facts)
- Instagram URL (the icon stays hidden while it's empty)
- WhatsApp: assumes 099770 23222 is on WhatsApp

## Replacing photos
All photos are royalty-free Unsplash stand-ins. To replace one, drop a new file into `public/assets/img/` with the **same name** and the layout picks it up:

| Slot | Used in |
|---|---|
| `hero-tunnel-01` … `hero-tunnel-20.jpg` | 3D tunnel planes (reused around the walls, ~44 planes) |
| `story-storefront.jpg`, `story-dish.jpg` | Our Story collage |
| `menu-page-02` … `menu-page-06.jpg` | Menu book chapters |
| `ambience-night.jpg` | Shop Ambience card |
| `gallery-ambience-01.jpg`, `gallery-food-01…04.jpg` | Gallery bento |
| `logo.svg`, `location-map.svg` | Brand badge and static map fallback |

Recommended sizes: tunnel 640×460, gallery 700×600 (feature 1300×1100), menu 900×900. Save as JPEG at about 70% quality.

## Behaviour notes
- The hero camera depth comes from **scroll progress** (no timed animation). A light pointer tilt is added on desktop. The animation loop pauses when the hero is off-screen.
- Screens under 700px wide use a lighter single-axis layout: 16 photo cards, angled toward the centre, fly past along the depth axis. Touch scrolling moves the camera 1:1 with no easing. When the mobile address bar shows or hides, the tunnel is not rebuilt. The grid is drawn with thin line elements rather than full-size wall layers, which keeps GPU memory low on high-density phone screens.
- `prefers-reduced-motion`: the tunnel stays still, page turns become fades and the marquee stops scrolling.
- Browsers without 3D transforms get a static photo grid behind the hero. A missing image shows a labelled placeholder.
- The menu book works with ←/→/Home/End keys, labelled previous/next buttons and page dots, and announces page changes to screen readers.
- The open/closed pill and the "Today" row use Indore time (Asia/Kolkata).
