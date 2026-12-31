# EMMX Labs website

The finished website. Nothing needs to be rebuilt.

| Folder | What it is |
|---|---|
| `ready-to-upload` | The built site: plain HTML, CSS, JavaScript and images. Upload it as it is. |
| `source-code` | The Next.js project the site is built from. Use it to make changes. |

## Put it online without building

1. In `ready-to-upload`, find `https://your-domain.example` and replace it with the real address in these files: `index.html`, `index.txt`, `404.html`, `robots.txt`, `sitemap.xml`. It is used for link previews and search engines.
2. Upload everything **inside** `ready-to-upload` to the root of the domain or subdomain.

It runs on any static host: Netlify, Vercel, Cloudflare Pages, S3, Nginx, Apache or cPanel. No Node server or database is needed.

It must sit at the root (`example.com` or `www.example.com`), not in a subfolder (`example.com/site`).

To look at it on your own computer, run this inside `ready-to-upload`, then open http://localhost:3000. Opening `index.html` with a double click will not work.

    npx serve -l 3000

## Make changes

Needs Node 20 or newer. Inside `source-code`:

    npm ci
    npm run dev        # http://localhost:3000

To build with the real address, copy `.env.example` to `.env.local`, set the address in it, then:

    npm run build      # writes the finished site to /out

Upload the contents of `out`. If the build is done by the host, set `NEXT_PUBLIC_SITE_URL` there; the output folder is `out`.

## Where things are

| To change | Open |
|---|---|
| Any text, link, agent, logo list or download card | `lib/content.ts` |
| Colours, sizes, spacing, phone and tablet layout | `app/globals.css` |
| Order of the sections | `app/page.tsx` |
| Chief of Staff scene | `components/Relay.tsx`, `lib/content.ts` |
| Voice demo | `components/Control.tsx` |
| Abilities photos | `components/Powers.tsx`, `public/photos/powers` |
| 3D agents | `components/Stage.tsx` |
| Logos and images | `public` |

Built with Next.js 15 (static export), React 19, TypeScript, three.js and Lenis. Fonts are included, so nothing loads from another site. There are no API keys, tracking scripts or cookies.

## Before launch

- Only the Windows download has a link. To switch on another platform, add its `href` to its card in `lib/content.ts`.
- "Log in" and "License" point to `xlabsfront.strtesting.com`. Change them in `links` in `lib/content.ts` if the live address is different.
- The agents' chats and updates in the demos are sample content.
- Company and app logos belong to their owners. Check their brand rules before launch.
- The source and licence of the photos in `public/photos` are not recorded here. Confirm them, or swap in your own photos with the same file names.
