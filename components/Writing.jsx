import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import Section from "@/components/Section";

export default function Writing({ site }) {
  const posts = getAllPosts();
  if (posts.length === 0) return null;
  return (
    <Section id="writing" title={site.ui.sections.notes}>
      <ul className="space-y-4 text-[14.5px]">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/writing/${post.slug}`} className="group flex items-baseline justify-between gap-4">
              <span className="font-medium text-foreground group-hover:text-accent">{post.title}</span>
              <span className="shrink-0 font-mono text-xs text-muted">{post.date}</span>
            </Link>
            {post.summary ? <p className="mt-1 text-sm text-muted">{post.summary}</p> : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
