import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

const parsePostDate = (value) => new Date(String(value).replace(",", ""));

export async function GET(context) {
  const posts = await getCollection("posts");
  const items = posts
    .map((post) => ({
      title: post.data.title,
      pubDate: parsePostDate(post.data.date),
      description: post.data.description,
      link: `/posts/${post.slug}/`,
    }))
    .sort((a, b) => b.pubDate - a.pubDate);

  return rss({
    title: "Neuron AI Blog",
    description: "Posts from Neuron AI Blog.",
    site: context.site,
    items,
  });
}
