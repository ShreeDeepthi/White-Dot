import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { requireAdmin } from "../../../../lib/auth";
import { slugify } from "../../../../lib/slugify";

export async function GET() {
  try {
    await requireAdmin();
  } catch (err) {
    return NextResponse.json({ error: "Unauthorized" }, { status: err.status || 401 });
  }

  const posts = await prisma.post.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json({ posts });
}

export async function POST(request) {
  try {
    await requireAdmin();
  } catch (err) {
    return NextResponse.json({ error: "Unauthorized" }, { status: err.status || 401 });
  }

  const body = await request.json().catch(() => ({}));
  const { title, excerpt, content, coverUrl, published } = body;

  if (!title || !excerpt || !content) {
    return NextResponse.json(
      { error: "Title, excerpt, and content are required." },
      { status: 400 }
    );
  }

  const baseSlug = slugify(body.slug || title);
  if (!baseSlug) {
    return NextResponse.json({ error: "Could not derive a slug from the title." }, { status: 400 });
  }

  let slug = baseSlug;
  let suffix = 1;
  while (await prisma.post.findUnique({ where: { slug } })) {
    suffix += 1;
    slug = `${baseSlug}-${suffix}`;
  }

  const post = await prisma.post.create({
    data: {
      slug,
      title,
      excerpt,
      content,
      coverUrl: coverUrl || null,
      published: published ?? true,
    },
  });

  return NextResponse.json({ post }, { status: 201 });
}
