# Jamie Zhang — Two Lenses

A bilingual, multi-page personal website for Jamie Zhang, an independent builder based in Changsha.

The site introduces one person through two complementary lenses:

- `/jamie` — a broader portrait of Jamie as a builder, operator, and host
- `/submemo` — a focused portrait of Jamie building SubMemo
- `/` — a one-screen portal connecting the two stories

## Experience

- Chinese and English presentation
- interactive memory constellation
- SubMemo process demonstration and daily-report composer
- Huanyu SPACE salon themes
- responsive desktop and mobile layouts
- reduced-motion accessibility support

## Local development

```bash
npm install
npm run dev:next
```

Open `http://localhost:3000`.

## Production builds

```bash
# Standard Next.js build used by Vercel
npm run build:vercel

# Vinext/Cloudflare artifact used by ChatGPT Sites
npm run build
```

## Credits

The full Jamie portrait was co-created with ChatGPT. The focused SubMemo portrait was built with Claude Code and subsequently edited for public accuracy and the shared site architecture.
