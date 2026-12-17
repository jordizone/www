// ponytail: one folder in src/assets/photos = one collection; folder name is the url and title
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*/*.{jpg,jpeg,JPG,png}', { eager: true });

// titles the folder name can't spell; anything else is title-cased from the folder name
const titles: Record<string, string> = {
  'rio-de-janeiro': 'Rio de Janeiro',
  manaus: 'Manaus (Amazonia)',
};

export type Collection = { slug: string; title: string; photos: ImageMetadata[] };

const bySlug = new Map<string, Collection>();
for (const [path, mod] of Object.entries(files).sort(([a], [b]) => a.localeCompare(b))) {
  const slug = path.split('/').at(-2)!;
  const title = titles[slug] ?? slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  if (!bySlug.has(slug)) bySlug.set(slug, { slug, title, photos: [] });
  bySlug.get(slug)!.photos.push(mod.default);
}

export const collections = [...bySlug.values()];
