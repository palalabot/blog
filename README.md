# blog

The blog for Joe Palala, built with Astro, for blog.getjoe.dev. It shares the navbar style and colour themes of [getjoe.dev](https://www.getjoe.dev).

```bash
pnpm install
pnpm dev     # local server
pnpm test    # post rendering checks
pnpm build   # static site in dist/
```

Needs Node 22.23.4 or newer (required by Astro 7). Posts live in `src/data/posts.js`, newest first.

## Going live

The blog pages were removed from getjoe.dev on 29 December 2026, so these posts are offline until this site is deployed.

1. Deploy this repo and point `blog.getjoe.dev` at it.
2. Check that the posts load there.
3. In getjoe.dev: permanently redirect `/blog` to `https://blog.getjoe.dev` and `/blog/:slug` to `https://blog.getjoe.dev/:slug`, send `/blog/pfsense-general-information` (a retired post) to the blog home, and add links to the blog.
4. Add blog.getjoe.dev to Google Search Console.
