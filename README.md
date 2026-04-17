# Proteinomat website

Modern, bilingual (PT/EN) static site built with Astro. Deployed to Cloudflare Pages.

## Stack

- **Astro 4** — static site generator
- **i18n** — PT default at `/`, EN at `/en/`, URL-aware language toggle
- **Cloudflare Pages** — free hosting + global CDN + custom domain
- **n8n webhook** — contact form automation

## Pages (11 total)

| PT | EN | Purpose |
|---|---|---|
| `/` | `/en/` | Homepage — hero, benefits, how-it-works, testimonial, contact |
| `/parcerias` | `/en/partnerships` | Three pricing tiers + comparison table |
| `/como-funciona` | `/en/how-it-works` | 6 technology features + full machine spec sheet |
| `/contacto` | `/en/contact` | Dedicated contact page with sidebar info + form |
| `/faq` | `/en/faq` | 8 Q&As with accordion |
| `/404` | | Bilingual not-found page |

Plus: `favicon.svg`, `robots.txt`, `sitemap.xml` with hreflang alternates.

## Local development

```bash
npm install
npm run dev
```

Runs at `http://localhost:4321`.

## Project structure

```
src/
├── pages/
│   ├── index.astro              # PT: /
│   ├── parcerias.astro          # PT: /parcerias
│   ├── como-funciona.astro      # PT: /como-funciona
│   ├── contacto.astro           # PT: /contacto
│   ├── faq.astro                # PT: /faq
│   ├── 404.astro                # 404 page (bilingual)
│   ├── sitemap.xml.ts           # Sitemap generator
│   └── en/                      # Mirror EN versions
│       ├── index.astro
│       ├── partnerships.astro
│       ├── how-it-works.astro
│       ├── contact.astro
│       └── faq.astro
├── layouts/
│   └── BaseLayout.astro         # Nav, footer, fonts, meta
├── components/
│   ├── HomePage.astro           # Shared home content (PT/EN)
│   ├── PartnershipPage.astro
│   ├── HowItWorksPage.astro
│   ├── ContactPage.astro
│   └── FaqPage.astro
├── i18n/
│   ├── pt.ts                    # All Portuguese copy
│   ├── en.ts                    # All English copy
│   └── index.ts                 # Helpers + URL path mapping
└── styles/
    └── global.css               # All styles, CSS vars
public/
├── favicon.svg
├── robots.txt
└── images/                      # Drop photos here
```

## Editing content

All copy lives in `src/i18n/pt.ts` and `src/i18n/en.ts`. Edit there — both language versions update automatically.

## Colour palette

Defined as CSS variables in `src/styles/global.css`:

| Variable | Hex | Use |
|---|---|---|
| `--cream` | `#F5F0E8` | Primary background |
| `--beige` | `#E8DCC8` | Card backgrounds |
| `--caramel` | `#B8895A` | Accent, CTAs, italics |
| `--brown-deep` | `#2C1F18` | Primary text, dark sections |
| `--brown` | `#5C4033` | Body text |
| `--off-black` | `#1A1410` | Footer |

## Fonts

- **Instrument Sans** — headings (italic for accent words)
- **Geist** — body copy

## Adding the hero photo

1. Drop image at `public/images/machine.jpg`
2. In `src/components/HomePage.astro`, replace the `hero-visual-placeholder` div with:
   ```astro
   <img src="/images/machine.jpg" alt="Proteinomat vending machine" />
   ```

## Contact form — n8n setup

The form posts JSON to a webhook:

1. In n8n, create a workflow with a **Webhook** trigger:
   - Method: `POST`
   - Path: `proteinomat-contact`
   - Response: `Respond immediately`
2. Add downstream nodes for email notification, Notion/Sheets logging, auto-reply, etc.
3. Copy the production webhook URL
4. Replace `WEBHOOK_URL` in **both** files:
   - `src/components/HomePage.astro`
   - `src/components/ContactPage.astro`

Form payload:
```json
{
  "name": "...",
  "gym": "...",
  "email": "...",
  "phone": "...",
  "message": "...",
  "lang": "pt" | "en",
  "source": "proteinomat.pt" | "proteinomat.pt/contact",
  "timestamp": "2026-04-17T..."
}
```

## Deploying to Cloudflare Pages

1. Push this repo to GitHub
2. Cloudflare dashboard → Pages → Create project → Connect to Git
3. Configure:
   - Build command: `npm run build`
   - Build output: `dist`
   - Framework: Astro (auto-detected)
4. Deploy (~2 min first build)
5. Custom domains → add `proteinomat.pt` and `www.proteinomat.pt`
6. Update DNS records to point at Cloudflare

## Cost

| Item | Cost |
|---|---|
| Cloudflare Pages | €0/year |
| Domain | ~€12/year |
| n8n (existing) | €0 |
| **Total** | **~€12/year vs €300 on Wix** |

## Before going live

- [ ] Add real vending machine photos to `public/images/`
- [ ] Replace `WEBHOOK_URL` in HomePage.astro + ContactPage.astro
- [ ] Update phone in `info_phone` (pt.ts + en.ts, currently `+351 000 000 000`)
- [ ] Native PT review of copy
- [ ] Add `og:image` for social sharing
- [ ] Cancel Wix renewal
