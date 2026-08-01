"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PostsTable({ posts }) {
  const router = useRouter();
  const [pendingId, setPendingId] = useState(null);

  async function handleDelete(id, title) {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;

    setPendingId(id);
    const res = await fetch(`/api/admin/posts/${id}`, { method: "DELETE" });
    setPendingId(null);

    if (res.ok) {
      router.refresh();
    } else {
      window.alert("Failed to delete post.");
    }
  }

  if (posts.length === 0) {
    return <p className="admin-empty">No posts yet — create your first one.</p>;
  }

  return (
    <div className="admin-table-scroll">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Created</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id}>
              <td>{post.title}</td>
              <td>
                <span className={`admin-status ${post.published ? "published" : "draft"}`}>
                  {post.published ? "Published" : "Draft"}
                </span>
              </td>
              <td>{new Date(post.createdAt).toLocaleDateString()}</td>
              <td>
                <div className="admin-row-actions">
                  <Link href={`/admin/posts/${post.id}`}>Edit</Link>
                  <button
                    type="button"
                    disabled={pendingId === post.id}
                    onClick={() => handleDelete(post.id, post.title)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
