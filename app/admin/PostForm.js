"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

async function uploadImage(file) {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Upload failed.");
  return data.url;
}

export default function PostForm({ initialPost }) {
  const router = useRouter();
  const isEditing = Boolean(initialPost);
  const textareaRef = useRef(null);
  const imageInputRef = useRef(null);
  const coverInputRef = useRef(null);

  const [title, setTitle] = useState(initialPost?.title || "");
  const [slug, setSlug] = useState(initialPost?.slug || "");
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt || "");
  const [coverUrl, setCoverUrl] = useState(initialPost?.coverUrl || "");
  const [content, setContent] = useState(initialPost?.content || "");
  const [published, setPublished] = useState(initialPost?.published ?? true);
  const [slugTouched, setSlugTouched] = useState(isEditing);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);

  function handleTitleChange(value) {
    setTitle(value);
    if (!slugTouched) {
      setSlug(
        value
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9\s-]/g, "")
          .replace(/\s+/g, "-")
          .replace(/-+/g, "-")
      );
    }
  }

  // Wraps the current selection with markdown syntax (e.g. **bold**), or inserts
  // placeholder text wrapped in the syntax when nothing is selected.
  function wrapSelection(before, after = before, placeholder = "text") {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const selected = content.slice(start, end) || placeholder;
    const next = content.slice(0, start) + before + selected + after + content.slice(end);
    setContent(next);
    requestAnimationFrame(() => {
      ta.focus();
      ta.setSelectionRange(start + before.length, start + before.length + selected.length);
    });
  }

  // Prefixes each line touched by the current selection (e.g. "## ", "- ", "> ").
  function prefixLines(prefix) {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const lineStart = content.lastIndexOf("\n", start - 1) + 1;
    const lineEndIdx = content.indexOf("\n", end);
    const lineEnd = lineEndIdx === -1 ? content.length : lineEndIdx;
    const block = content.slice(lineStart, lineEnd);
    const prefixed = block
      .split("\n")
      .map((line) => (line.startsWith(prefix) ? line : prefix + line))
      .join("\n");
    const next = content.slice(0, lineStart) + prefixed + content.slice(lineEnd);
    setContent(next);
    requestAnimationFrame(() => {
      ta.focus();
      const cursor = lineStart + prefixed.length;
      ta.setSelectionRange(cursor, cursor);
    });
  }

  function insertAtCursor(text) {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const next = content.slice(0, start) + text + content.slice(end);
    setContent(next);
    requestAnimationFrame(() => {
      ta.focus();
      const cursor = start + text.length;
      ta.setSelectionRange(cursor, cursor);
    });
  }

  async function handleImageFile(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError("");
    setUploadingImage(true);
    try {
      const url = await uploadImage(file);
      const ta = textareaRef.current;
      const start = ta?.selectionStart ?? content.length;
      const needsLeadingBreak = start > 0 && content[start - 1] !== "\n";
      const alt = file.name.replace(/\.[^.]+$/, "");
      insertAtCursor(`${needsLeadingBreak ? "\n\n" : ""}![${alt}](${url})\n\n`);
    } catch (err) {
      setError(err.message || "Image upload failed.");
    } finally {
      setUploadingImage(false);
    }
  }

  async function handleCoverFile(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError("");
    setUploadingCover(true);
    try {
      const url = await uploadImage(file);
      setCoverUrl(url);
    } catch (err) {
      setError(err.message || "Image upload failed.");
    } finally {
      setUploadingCover(false);
    }
  }

  function handleLink() {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const selected = content.slice(start, end) || "link text";
    const url = window.prompt("Link URL");
    if (!url) return;
    const next = content.slice(0, start) + `[${selected}](${url})` + content.slice(end);
    setContent(next);
    requestAnimationFrame(() => ta.focus());
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);

    const payload = { title, slug, excerpt, coverUrl, content, published };
    const url = isEditing ? `/api/admin/posts/${initialPost.id}` : "/api/admin/posts";
    const method = isEditing ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to save post.");
        setSaving(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      setSaving(false);
    }
  }

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      <label>
        Title
        <input
          type="text"
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          required
        />
      </label>

      <label>
        Slug
        <input
          type="text"
          value={slug}
          onChange={(e) => {
            setSlugTouched(true);
            setSlug(e.target.value);
          }}
          required
        />
      </label>

      <label>
        Excerpt
        <input
          type="text"
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          required
        />
      </label>

      <label>
        Cover image
        <div className="admin-cover-row">
          <input
            type="url"
            value={coverUrl}
            onChange={(e) => setCoverUrl(e.target.value)}
            placeholder="https://… or upload one"
          />
          <input
            type="file"
            accept="image/*"
            ref={coverInputRef}
            onChange={handleCoverFile}
            hidden
          />
          <button
            type="button"
            className="secondary"
            disabled={uploadingCover}
            onClick={() => coverInputRef.current?.click()}
          >
            {uploadingCover ? "Uploading…" : "Upload"}
          </button>
        </div>
        {coverUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={coverUrl} alt="Cover preview" className="admin-cover-preview" />
        )}
      </label>

      <label>
        Content (Markdown)
        <div className="md-toolbar">
          <button type="button" title="Bold" onClick={() => wrapSelection("**")}>
            <strong>B</strong>
          </button>
          <button type="button" title="Italic" onClick={() => wrapSelection("*")}>
            <em>I</em>
          </button>
          <button type="button" title="Heading 2" onClick={() => prefixLines("## ")}>
            H2
          </button>
          <button type="button" title="Heading 3" onClick={() => prefixLines("### ")}>
            H3
          </button>
          <button type="button" title="Quote" onClick={() => prefixLines("> ")}>
            “ ”
          </button>
          <button type="button" title="Bulleted list" onClick={() => prefixLines("- ")}>
            • List
          </button>
          <button type="button" title="Numbered list" onClick={() => prefixLines("1. ")}>
            1. List
          </button>
          <button type="button" title="Inline code" onClick={() => wrapSelection("`")}>
            {"</>"}
          </button>
          <button type="button" title="Link" onClick={handleLink}>
            Link
          </button>
          <span className="md-toolbar-divider" />
          <input
            type="file"
            accept="image/*"
            ref={imageInputRef}
            onChange={handleImageFile}
            hidden
          />
          <button
            type="button"
            title="Insert image"
            disabled={uploadingImage}
            onClick={() => imageInputRef.current?.click()}
          >
            {uploadingImage ? "Uploading…" : "🖼 Image"}
          </button>
        </div>
        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
      </label>

      {content && (
        <div>
          <p className="admin-eyebrow">Preview</p>
          <div className="admin-preview">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
          </div>
        </div>
      )}

      <label className="admin-checkbox-row">
        <input
          type="checkbox"
          checked={published}
          onChange={(e) => setPublished(e.target.checked)}
        />
        Published
      </label>

      {error && <p className="admin-error">{error}</p>}

      <div className="admin-form-actions">
        <button type="submit" disabled={saving}>
          {saving ? "Saving…" : isEditing ? "Save changes" : "Create post"}
        </button>
        <button type="button" className="secondary" onClick={() => router.push("/admin")}>
          Cancel
        </button>
      </div>
    </form>
  );
}
