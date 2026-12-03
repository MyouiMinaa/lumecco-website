# Lume C. Co website

Single-page website for **Lume C. Co**, a home remodeling and contracting company in the Indianapolis area.
It's plain HTML, CSS and JavaScript, with no frameworks and no build step, so it can be hosted on GitHub Pages as-is.

## Files

| File | What it does |
|---|---|
| `index.html` | All the page **content and structure** (text, sections, form). Edit wording here. |
| `styles.css` | All the **look**: colors, fonts, spacing, and layout for phone/tablet/desktop. Brand colors are at the top under `:root`. |
| `script.js` | Small **behaviors**: mobile menu, sending the quote form, hiding the sticky button, fade-ins. |
| `assets/` | Logo, favicons, social-share image (and later, real project photos). |
| `.nojekyll` | Tells GitHub Pages to serve the files exactly as they are. |

## Preview locally

From this folder, run:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser. Press `Ctrl + C` in the terminal to stop.
(You can also just double-click `index.html`, but a local server behaves more like the real site.)

## Connect the quote form (Formspree)

1. Go to <https://formspree.io> and sign up (the free plan allows 50 submissions/month).
2. Click **+ New Form**, name it "Quote requests", and set the email to `Lumenc.co@gmail.com`.
3. Formspree shows an endpoint like `https://formspree.io/f/xyzabcde`. The part after `/f/` is your **form ID**.
4. In `index.html`, search for `FORM_ID_HERE` and replace it with your ID.
5. Publish the site, submit a test request, and confirm the email Formspree sends you (first time only).

Until step 4 is done, the form shows a "not connected yet" message with the phone number instead of sending.

## Images

There are **no real project photos yet**. These placeholders are free-license photos from [Unsplash](https://unsplash.com/license).
They set the mood only and are **not** presented as Lume C. Co's work (the footer says so too).

| Where | Current image (in `index.html`) | Swap with |
|---|---|---|
| Hero (top of page) | `https://images.unsplash.com/photo-1600607687939-ce8a6c25118c` | `assets/hero.jpg` |
| Why Us section | `https://images.unsplash.com/photo-1484154218962-a197022b5858` | `assets/why-us.jpg` |
| Quote section background | `https://images.unsplash.com/photo-1600585154340-be6161a56a0c` | `assets/quote-bg.jpg` |

To swap one, save your photo into `assets/`, then in `index.html` search for `IMAGE:` and change that `<img>`'s `src` (and `alt` text) to e.g. `assets/hero.jpg`.
Tip: resize photos to about 1800px wide and compress them (e.g. with <https://squoosh.app>) so the site stays fast.

### Turning on the Projects / Gallery section
It's already built but commented out in `index.html` (search for `PROJECTS / GALLERY`). Follow the 4 steps in the comment there.
Only use photos of the company's own completed jobs.

## Logo & brand

- `assets/logo.svg`: full wordmark (LC monogram + "Lume C. Co").
- `assets/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`: browser tab and phone home-screen icons.
- `assets/og-image.png`: the preview picture shown when the link is shared on social media or in texts.

Colors: cream `#F3EBE0`, charcoal `#6E6E6E`, mauve `#A07AA6`. For small text and buttons, slightly deeper shades
(`#3F3C3B` text, `#7B5782` mauve) are used so the text is easy to read (WCAG AA contrast).
Fonts: Cormorant Garamond (headings) and Inter (body) from Google Fonts.

## Editing common things

- **Service descriptions:** in `index.html`, find the `SERVICES` section and change the `<p>` under each service.
- **Phone / email:** search `index.html` for `317-371-3902`, `317-457-2639` or `Lumenc.co@gmail.com`. Update both the visible text and the `href="tel:…"` / `href="mailto:…"` parts.
- **Colors:** change the variables at the top of `styles.css`.

## Publishing on GitHub Pages (when ready)

1. Create a repository on GitHub and push this folder to it.
2. In the repo, open **Settings → Pages**, set **Source: Deploy from a branch**, branch `main`, folder `/ (root)`.
3. To use `lumecco.com`: in the same Pages settings, enter the custom domain, then update the domain's DNS records as GitHub describes. Do this when you're ready to retire the Canva page.
