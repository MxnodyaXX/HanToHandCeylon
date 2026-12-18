# Hand to Hand Ceylon — Website

Website for **Hand to Hand Ceylon**, a Sri Lankan non-profit helping children, families and villages through education, food, healthcare and disaster relief.

Built with **Next.js**, **React**, **Motion** (animations) and **Lenis** (smooth scrolling).

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server (auto-refreshes on save) |
| `npm run build` | Build the production version |
| `npm start` | Run the production build |

## Editing content

All text, numbers, campaigns, testimonials, contact details and photo links live in one file:

**[`data/site.ts`](data/site.ts)**

Change them there; you don't need to touch the components.

> The photos are currently Unsplash placeholders, and the contact details, amounts and testimonials are sample content. Replace them with real ones before launch.

## Project structure

```
app/                  Page, root layout and global styles (globals.css)
components/
  layout/             Providers (loader, smooth scroll), Aurora background, Nav, Footer
  sections/           One file per page section: Hero, Marquee, Mission, Causes,
                      Story, Gallery, Testimonials, Donate
  ui/                 Reusable animation helpers (motion.tsx) and icons
data/site.ts          All editable website content
lib/                  Small helpers (donate-click burst)
public/               Logo and static files served as-is
brand/                Original logo file
archive/              Earlier plain-HTML design versions (open index.html in a browser)
```

## Deploying

The easiest option is [Vercel](https://vercel.com) (free for this kind of site): import the GitHub repository and click **Deploy**. No settings need changing.

## Still to do

- Connect a payment gateway (e.g. PayHere) to the donate buttons
- Replace placeholder photos and sample content
