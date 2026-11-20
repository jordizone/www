import { getCollection } from "astro:content";

export const interests = [
  { href: "/map", label: "Travel", note: "places I've been", dot: "#a7c7ff", emoji: "🗺️" },
  { href: "/books", label: "Books", note: "what I'm reading", dot: "#ffc59e", emoji: "📚" },
  { href: "/running", label: "Running", note: "miles and races", dot: "#b5e3b0", emoji: "🏃" },
  { href: "/photos", label: "Photos", note: "taken along the way", dot: "#f5b8d8", emoji: "📷" },
  { href: "/calistenics", label: "Calisthenics", note: "bodyweight training", dot: "#ffe08a", emoji: "🤸" },
  { href: "/jiu-jitsu", label: "Jiu-jitsu", note: "just started", dot: "#cdb8f5", emoji: "🥋" },
];

export async function loadHome() {
  const posts = (await getCollection("blog", ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
    .map((p) => ({ href: `/blog/${p.id}`, title: p.data.title, note: p.data.description, date: p.data.pubDate }));
  const lab = (await getCollection("lab", ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
    .map((e) => ({ href: `/lab/${e.id}`, title: e.data.title, note: e.data.description, date: e.data.date }));
  return { posts, lab, interests };
}

export type Home = Awaited<ReturnType<typeof loadHome>>;
