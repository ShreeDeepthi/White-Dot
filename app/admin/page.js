import Link from "next/link";
import { prisma } from "../../lib/prisma";
import LogoutButton from "./LogoutButton";
import PostsTable from "./PostsTable";
import "./admin.css";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const posts = await prisma.post.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Blog Posts</h1>
        <div className="admin-header-actions">
          <Link href="/admin/posts/new" className="button">
            New post
          </Link>
          <LogoutButton />
        </div>
      </div>

      <PostsTable posts={JSON.parse(JSON.stringify(posts))} />
    </div>
  );
}
