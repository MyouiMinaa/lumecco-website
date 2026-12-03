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

## Quote form (Formspree)

The form is connected to Formspree form **`mkjbwrql`** (in `index.html`, `action="https://formspree.io/f/mkjbwrql"`).
Submissions are emailed to whichever address is set on that form in the Formspree dashboard.

After publishing, send one test request from the live site to confirm the email arrives (check spam the first time).
The free Formspree plan allows 50 submissions per month.

## Images

| Where | File | Source |
|---|---|---|
| Our Work section | `assets/projects/bathroom-remodel.jpg` | **Real Lume C. Co project** |
| Hero (top of page) | `https://images.unsplash.com/photo-1615529182904-14819c35db37` | Unsplash stock (free license) |
| Why Us section | `https://images.unsplash.com/photo-1484154218962-a197022b5858` | Unsplash stock (free license) |

Stock photos only set the mood and are **not** presented as Lume C. Co's work (the footer says so too).
To swap one, save the new photo into `assets/`, then in `index.html` search for `IMAGE:` and change that `<img>`'s `src` and `alt` text.
Tip: resize photos to about 1800px wide (hero) or 1000–1400px (others) and compress them (e.g. with <https://squoosh.app>) so the site stays fast.

### Adding more projects
The **Our Work** section shows one real project. A full **Projects / Gallery** grid is also built but commented out in `index.html`
(search for `PROJECTS / GALLERY`). Follow the steps in that comment once there are several real project photos.

## Logo & brand

- `assets/logo.svg`: the logo from the business card (house outline with chimney + "Lume C. Co"), redrawn as a sharp SVG.
  The header and footer use the same artwork inline in `index.html`.
- `assets/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`: browser tab and phone home-screen icons (the house outline).
- `assets/og-image.png`: the preview picture shown when the link is shared on social media or in texts.

Colors (top of `styles.css`): beige `#F3EBE0` / `#E9DCC9`, white `#FFFDF9`, brand brown `#7B5534`,
light brown `#B08A62` for decorative lines, dark espresso `#3B2B20` for the footer.
Fonts: Cinzel (logo), Cormorant Garamond (headings), Inter (body), all from Google Fonts.
Tagline from the business card: "With us, you'll work stress free" (shown next to the quote form).

## Editing common things

- **Service descriptions:** in `index.html`, find the `SERVICES` section and change the `<p>` under each service.
- **Phone / email:** search `index.html` for `317-371-3902`, `317-457-2639` or `Lumenc.co@gmail.com` (hero, quote section and footer). Update both the visible text and the `href="tel:…"` / `href="mailto:…"` parts.
- **"About the brothers" text:** in the `WHY US` section. It's a draft, so adjust it to how they'd describe themselves.
- **Colors:** change the variables at the top of `styles.css`.

## Publishing on GitHub Pages (when ready)

1. Create a repository on GitHub and push this folder to it.
2. In the repo, open **Settings → Pages**, set **Source: Deploy from a branch**, branch `main`, folder `/ (root)`.
3. To use `lumecco.com`: in the same Pages settings, enter the custom domain, then update the domain's DNS records as GitHub describes. Do this when you're ready to retire the Canva page.
