import { BlogTrackedLink } from "@/components/analytics/BlogTrackedLink";
import type { BlogPost } from "@/lib/blog";
import { getRelatedPosts } from "@/lib/blog-related";

interface BlogRelatedPostsProps {
    post: BlogPost;
    posts: BlogPost[];
}

/** Server-rendered links to sibling posts, so no article is an orphan. */
export function BlogRelatedPosts({ post, posts }: BlogRelatedPostsProps) {
    const related = getRelatedPosts(post, posts);
    if (related.length === 0) return null;

    const ko = post.lang === "ko";

    return (
        <nav aria-label={ko ? "다른 글" : "More from the blog"} className="mt-16">
            <h2 className="mb-4 text-[20px] font-semibold text-foreground">
                {ko ? "함께 읽으면 좋은 글" : "More from the blog"}
            </h2>
            <ul className="grid gap-1 sm:grid-cols-2">
                {related.map((p) => (
                    <li key={p.slug}>
                        <BlogTrackedLink
                            href={`/blog/${p.slug}`}
                            postSlug={post.slug}
                            placement="related"
                            targetType="blog"
                            className={`block h-full bg-card p-4 transition-colors duration-150 hover:bg-vibe-electric hover:text-vibe-deep focus-visible:bg-vibe-electric focus-visible:text-vibe-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vibe-link motion-reduce:transition-none ${ko ? "break-keep" : ""}`}
                        >
                            <span className="block text-[13px] font-semibold uppercase tracking-wide opacity-70">{p.category}</span>
                            <span className="mt-1 block text-[17px] font-semibold leading-snug">{p.title}</span>
                        </BlogTrackedLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
