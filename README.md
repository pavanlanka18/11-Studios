# 11 Studio website

Design: Version B "Blue screen" (paper `#EEEBE4`, ink `#111111`, cobalt `#2633E8`; Archivo condensed + Space Mono).
React 19 + Vite, plain CSS, no other runtime dependencies.

```
npm install
npm run dev      # shows draft + pending content with dashed outlines
npm run build    # production: only approved ("ready") content
npm run preview  # check the production build locally
npm test         # timecode + form validation
npm run lint
```

## Content

Every word lives in `src/content/site.js`, copied from `11-studio-agent-handoff/CONTENT.md`.

- `status: 'ready'` shows everywhere.
- `status: 'draft'` (copy waiting for the owner's approval) and `'pending'` (missing) show only in `npm run dev`.
- To approve draft copy, change its `status` to `'ready'`.
- Sections with nothing ready (Showreel, Work, Credits) are hidden with their nav links, and section numbers close up.

## Still waiting on the owner

Vector logo (then the 3D hero), showreel video, 3+ real projects, plan revisions / turnaround / limits,
FAQ answers, WhatsApp + social links, privacy and terms, and a form backend (`src/lib/submitEnquiry.js`
throws until one is connected, so the form never shows a false success).
