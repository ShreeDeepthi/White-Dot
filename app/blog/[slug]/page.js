import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import SiteHeader from "../../../components/SiteHeader";
import SiteFooter from "../../../components/SiteFooter";
import { prisma } from "../../../lib/prisma";
import "../blog.css";

export const dynamic = "force-dynamic";

async function getPost(slug) {
  const post = await prisma.post.findUnique({ where: { slug } });
  if (!post || !post.published) return null;
  return post;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};

  return {
    title: `${post.title} — White Dot Design Company`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.coverUrl ? [post.coverUrl] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <>
      <SiteHeader homeHref="/" forceOnLight />
      <main className="blog-post">
        <div className="blog-post-inner">
          <Link href="/blog" className="blog-post-back">
            ← Journal
          </Link>
          <time dateTime={post.createdAt.toISOString()}>
            {post.createdAt.toLocaleDateString("en-IN", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          <h1>{post.title}</h1>
          {post.coverUrl && (
            <img className="blog-post-cover" src={post.coverUrl} alt="" />
          )}
          <div className="blog-post-body">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
          </div>
        </div>
      </main>
      <SiteFooter homeHref="/" />
    </>
  );
}
