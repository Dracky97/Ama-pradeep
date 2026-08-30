# Ama & Pradeep — Wedding Invitation

A single-page digital wedding invitation built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion — in the spirit of [thedigitalyes.com](https://thedigitalyes.com) style invitations: an envelope-opening intro, countdown, love story, event details, gallery, guest wishes, and RSVP.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Personalize the content

Everything — names, dates, venues, story timeline, gallery, RSVP contact info — lives in one file:

```
src/config/site.ts
```

Edit the values there; no other code needs to change for a basic customization.

## Adding real photos

The couple photo, gallery, and envelope poster are elegant placeholders by default (no image files required to run the site). To use real photos:

1. Drop files into `public/images/` (see `public/images/README.md` for expected filenames).
2. In `src/components/CoupleSection.tsx` and `src/components/Gallery.tsx`, replace the `<PhotoPlaceholder .../>` usages with Next's `<Image src={...} alt={...} fill />` pointing at the config paths.

## Envelope-opening video

By default the envelope intro is a CSS/Framer Motion animation (wax seal breaks, flap opens, invitation card slides out) — no video needed.

To use your own video instead:

1. Drop your video at `public/videos/envelope-opening.mp4`.
2. In `src/config/site.ts`, set:
   ```ts
   envelope: {
     video: { enabled: true, src: "/videos/envelope-opening.mp4", poster: "/images/envelope-poster.jpg" },
   },
   ```
3. The video plays on tap and reveals the site when it ends (or when the viewer taps "Skip intro").

## Background music

Optional. Drop an MP3 at `public/audio/theme.mp3` and set `music.enabled = true` in `src/config/site.ts`. Playback starts once the envelope is opened (a user gesture, so autoplay isn't blocked) and can be toggled from the floating button in the bottom-left corner.

## RSVP

The RSVP form works as a local-only demo out of the box (shows a success state, no data is sent anywhere). To collect real responses, set `rsvp.submitUrl` in `src/config/site.ts` to any endpoint that accepts a JSON POST (Formspree, a Google Apps Script Web App, your own API route, etc.) — the form will POST `{ name, email, attending, guests, message }` to it.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- TypeScript
- Tailwind CSS v4
- [Framer Motion](https://www.framer.com/motion/) for animation
- [lucide-react](https://lucide.dev/) for icons

## Build

```bash
npm run build
npm run start
```
