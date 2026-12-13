import Link from "next/link";
import { blogPosts } from "@/lib/blog";
import { getPostsMentioningTool } from "@/lib/blog-related";
import type { ToolData } from "@/lib/tool-types";

interface Props {
    tool: ToolData;
}

/**
 * Server-rendered links from /tool/[slug] to the blog posts that discuss the
 * tool (see getPostsMentioningTool). Renders nothing when no post does.
 */
export function ToolBlogLinks({ tool }: Props) {
    const posts = getPostsMentioningTool(tool, blogPosts);
    if (posts.length === 0) return null;

    return (
        <nav aria-label={`${tool.title} on the blog`} className="mt-12">
            <h2 className="mb-4 text-2xl font-semibold text-foreground">{tool.title} on the blog</h2>
            <ul className="grid gap-1 sm:grid-cols-2">
                {posts.map((p) => (
                    <li key={p.slug}>
                        <Link
                            href={`/blog/${p.slug}`}
                            className="block h-full bg-card p-4 transition-colors duration-150 hover:bg-vibe-electric hover:text-vibe-deep focus-visible:bg-vibe-electric focus-visible:text-vibe-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vibe-link motion-reduce:transition-none"
                        >
                            <span className="block text-caption font-semibold uppercase tracking-wide opacity-70">{p.category}</span>
                            <span className="mt-1 block text-lead font-semibold leading-snug">{p.title}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
