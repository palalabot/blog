export const tagSlug = (tag) => tag.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Most used first, then by name.
export function groupByTag(posts) {
  const groups = new Map();
  for (const post of posts)
    for (const tag of post.tags) {
      const slug = tagSlug(tag);
      if (!groups.has(slug)) groups.set(slug, { tag, slug, posts: [] });
      groups.get(slug).posts.push(post);
    }
  return [...groups.values()].sort((a, b) => b.posts.length - a.posts.length || a.tag.localeCompare(b.tag));
}
