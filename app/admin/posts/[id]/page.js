import { notFound } from "next/navigation";
import { prisma } from "../../../../lib/prisma";
import PostForm from "../../PostForm";
import "../../admin.css";

export const dynamic = "force-dynamic";

export default async function EditPostPage({ params }) {
  const { id } = await params;
  const post = await prisma.post.findUnique({ where: { id } });

  if (!post) {
    notFound();
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Edit Post</h1>
      </div>
      <PostForm initialPost={JSON.parse(JSON.stringify(post))} />
    </div>
  );
}
