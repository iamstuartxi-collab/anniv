# Our Anniversary Website ♥

A romantic, surprise-packed single-page site — **navy (him) + yellow (her)** theme.
No build tools. Just open `index.html` in a browser.

## What's inside (surprises included)

1. **Envelope intro** — she clicks to "open the letter" and the site unfolds with a confetti burst
2. **Split hero** — his & her names on each side with a big beating heart in the middle, a typewriter tagline, and a live counter (years / months / days / hours / minutes together)
3. **"Reasons I Love You"** — 8 flip cards that reveal sweet messages with a mini confetti burst
4. **Our Journey timeline** — alternating navy/yellow chapters with a gradient rail
5. **Polaroid gallery** — tilted photo frames that straighten when hovered
6. **Pop-a-balloon** — click each balloon to pop it, reveal a secret message, and trigger confetti. Pop them all for a celebration burst
7. **Scratch card** — drag across to reveal a hidden message underneath
8. **Love letter** with ornamental corners
9. **"One last surprise" button** — launches fireworks and a final heartfelt modal
10. **Extras**
    - Floating hearts (navy + yellow) drift up the whole page
    - Click anywhere → a little heart floats up
    - Music toggle (bottom-right) plays a soft ambient tone — no external file needed

## Quick start

1. Double-click `index.html` to preview locally.
2. Customize the bits below.
3. Deploy to share.

## Customizing

### Your names — `index.html` (hero section)
```html
<h2 class="side-name">Stuart</h2>  <!-- him -->
<h2 class="side-name">My Love</h2> <!-- her -->
```
Also change the signature at the bottom of the letter: `— Stuart`.

### The "together since" date — `script.js` (top of file)
```js
const ANNIVERSARY_START = '2020-02-14T18:00:00';
```

### Typewriter taglines — `script.js`
```js
const TAGLINES = [
  'Every day with you is a love story.',
  'You are my favorite everything.',
  ...
];
```

### Reasons on the flip cards — `index.html`
Each card looks like this — edit the text inside `<p>`:
```html
<div class="flip"><div class="flip-inner">
  <div class="face face-front"><span>01</span></div>
  <div class="face face-back"><p>The way you laugh at your own jokes...</p></div>
</div></div>
```

### Timeline chapters — `index.html`
Each `<li>` inside `<ol class="timeline">` is one chapter. Alternate with classes `t-him` and `t-her` so they sit on opposite sides.

### Balloon messages — `script.js`
```js
const BALLOON_MESSAGES = [
  "You are my favorite hello and hardest goodbye.",
  ...
];
```

### Scratch card secret — `index.html`
Inside `<div class="scratch-reveal">` — edit the message and signature.

### Love letter — `index.html`
Inside `<article class="letter-card">` — rewrite freely.

### Real photos instead of gradient placeholders
1. Create a `photos/` folder next to `index.html`.
2. Add `1.jpg`, `2.jpg`, ..., `6.jpg`.
3. In `styles.css`, replace each `.ph-1` … `.ph-6` with:
   ```css
   .ph-1 { background-image: url('photos/1.jpg'); }
   .ph-2 { background-image: url('photos/2.jpg'); }
   /* ... */
   ```

## Theme colors

Defined at the top of `styles.css`:
```css
--navy:      #1B2A4E;  /* him */
--yellow:    #F9C846;  /* her */
```
Tweak these and the whole site re-themes.

## Share it with her (free, ~2 min)

- **Netlify Drop**: drag the whole folder onto https://app.netlify.com/drop
- **Vercel**: `npm i -g vercel` then `vercel` in this folder
- **GitHub Pages**: push to a repo, enable Pages

Made with love. Happy anniversary. ♥
