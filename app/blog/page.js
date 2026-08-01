import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";
import { prisma } from "../../lib/prisma";
import "./blog.css";

export const metadata = {
  title: "Journal — White Dot Design Company",
  description:
    "Notes on interior design, spatial planning, and the craft behind White Dot Design Company's projects in Hyderabad and beyond.",
};

export const dynamic = "force-dynamic";

export default async function BlogIndexPage() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <SiteHeader homeHref="/" forceOnLight />
      <main className="blog-page">
        <div className="blog-header">
          <p className="eyebrow">Journal</p>
          <h1>Notes on design, from the studio.</h1>
        </div>

        {posts.length === 0 ? (
          <p className="blog-empty">No posts yet — check back soon.</p>
        ) : (
          <div className="blog-grid">
            {posts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="blog-card">
                {post.coverUrl && (
                  <div className="blog-card-image">
                    <img src={post.coverUrl} alt="" />
                  </div>
                )}
                <time dateTime={post.createdAt.toISOString()}>
                  {post.createdAt.toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
              </Link>
            ))}
          </div>
        )}
      </main>
      <SiteFooter homeHref="/" />
    </>
  );
}
