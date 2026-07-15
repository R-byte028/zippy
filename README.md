# $ZIPPY Landing Page

Next.js 14 (App Router) + TypeScript + Tailwind CSS.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Requires internet access on first build (fonts
are fetched from Google Fonts at build time via `next/font/google`).

## Adding your images

Every image slot renders a dashed placeholder box (label + required
dimensions) until you provide a real file. To add one:

1. Drop the file into `public/images/`.
2. Open the component listed below and pass `src="/images/your-file.png"`
   to the relevant `<ImagePlaceholder />`.

| Component | Prop location | Suggested filename | Spec |
|---|---|---|---|
| `Hero.tsx` | hero mascot | `hero-mascot.png` | 640×640, transparent PNG |
| `About.tsx` | about scene | `about-scene.jpg` | 560×560 |
| `HowToBuy.tsx` | how-to-buy graphic | `how-to-buy.jpg` | 560×640 |
| `ChartClimb.tsx` | chart mascot | `chart-mascot.png` | 480×480, transparent PNG |
| `MemeWall.tsx` | 12 meme tiles | `meme-1.jpg` … `meme-12.jpg` | 300×300 each |

Example:

```tsx
<ImagePlaceholder
  src="/images/hero-mascot.png"
  alt="ZIPPY mascot"
  label="Hero mascot"
  spec="Transparent PNG, front-facing mascot shot"
  width={640}
  height={640}
  priority
  className="mt-6 rounded-2xl"
/>
```

Once `src` is set, the placeholder box is replaced by a real optimized
`next/image`.

## Structure

- `app/layout.tsx` — fonts (Anton / Space Grotesk / JetBrains Mono), metadata
- `app/page.tsx` — assembles all sections in order
- `components/` — one component per section (Header, Hero, Marquee, About,
  Tokenomics, Roadmap, HowToBuy, ChartClimb, CommunityHub, MemeWall, Faq,
  Footer)
- `components/ImagePlaceholder.tsx` — shared placeholder/real-image renderer

## Notes

- Copy is placeholder-quality — written to match tone, not final marketing
  copy. Swap it once you have approved messaging (especially anything
  implying financial claims — keep disclaimers if you touch the footer).
- The "Robinhood" and tokenomics figures are illustrative placeholders, not
  real values — update `Tokenomics.tsx` and `Roadmap.tsx` with your actual
  numbers before launch.
