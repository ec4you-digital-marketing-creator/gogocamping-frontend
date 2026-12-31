import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import LegacyPage from "@/components/LegacyPage";
import SiteNav from "@/components/SiteNav";
import { articleHtml, blogData } from "@/components/blogs";
import "@/styles/pages/blogs-article.css";

// The articles that are also in the site itself (content/blogs-<slug>.html), shown when there is no backend
const OWN = {
  "hills-before-the-world-wakes": {
    title: "The Hills Before the World Wakes",
    description: "No alarm. No snooze button. Just birds, a little breeze and a valley slowly coming to life. If you told us we'd be happily awake by 7 AM, we'd probably ask if you were feeling alright.",
  },
  "jawadhu-hills": {
    title: "When the Hills Take Flight: The Fascinating Butterfly Migration of Jawadhu Hills",
    description: "Every year, nature sets millions of tiny travellers in motion. And sometimes, the Jawadhu Hills become part of their remarkable journey.",
  },
  "kullar-kugai": {
    title: "Kullar Kugai: Why Are They Called the Dwarf Caves?",
    description: "Hidden in the forests of the Jawadhu Hills, near Polur, are some rather unusual stone structures. Their openings are barely two feet high, and they go by an equally unusual name: Kullar Kugai.",
  },
  "sky-with-no-off-switch": {
    title: "A Sky With No Off Switch",
    description: "You don't need a telescope, an astronomy app or even a clue about constellations. Just a clear night under the Jawadhu sky.",
  },
};

async function article(slug) {
  const posts = (await blogData())?.posts;
  if (posts?.length) {
    const post = posts.find((p) => p.slug === slug);
    return post ? { title: post.title, description: post.summary, html: articleHtml(post, posts) } : null;
  }
  if (Object.hasOwn(OWN, slug)) {
    return { ...OWN[slug], html: fs.readFileSync(path.join(process.cwd(), "content", `blogs-${slug}.html`), "utf8") };
  }
  return null;
}

export async function generateStaticParams() {
  const posts = (await blogData())?.posts;
  return (posts?.length ? posts.map((p) => p.slug) : Object.keys(OWN)).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const found = await article((await params).slug);
  return found ? { title: `${found.title} – GOGOCamping`, description: found.description } : {};
}

export default async function Page({ params }) {
  const found = await article((await params).slug);
  if (!found) notFound();
  return (
    <>
      <SiteNav variant="solid" current="blogs" />
      <LegacyPage file="blogs-article.html" slots={{ article: found.html }} />
    </>
  );
}
