# astroblog

The blog for Joe Palala, built with Astro, for blog.getjoe.dev. It shares the navbar style and colour themes of [getjoe.dev](https://www.getjoe.dev).

```bash
pnpm install
pnpm dev     # local server
pnpm test    # post rendering checks
pnpm build   # static site in dist/
```

Needs Node 22.23.4 or newer (required by Astro 7). Posts live in `src/data/posts.js`, newest first.

## Going live

Do these in order, so no existing link breaks.

1. Deploy this repo and point `blog.getjoe.dev` at it.
2. Check that the posts load there.
3. Only then, in getjoe.dev: permanently redirect `/blog` and `/blog/:slug` to the new addresses, update links and the sitemap, and remove the old blog pages.
4. Add blog.getjoe.dev to Google Search Console.
