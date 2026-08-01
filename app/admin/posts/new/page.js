import PostForm from "../../PostForm";
import "../../admin.css";

export default function NewPostPage() {
  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>New Post</h1>
      </div>
      <PostForm />
    </div>
  );
}
