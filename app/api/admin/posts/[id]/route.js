import { NextResponse } from "next/server";
import { prisma } from "../../../../../lib/prisma";
import { requireAdmin } from "../../../../../lib/auth";
import { slugify } from "../../../../../lib/slugify";

async function authorize() {
  try {
    await requireAdmin();
    return null;
  } catch (err) {
    return NextResponse.json({ error: "Unauthorized" }, { status: err.status || 401 });
  }
}

export async function GET(request, { params }) {
  const unauthorized = await authorize();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ post });
}

export async function PUT(request, { params }) {
  const unauthorized = await authorize();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const existing = await prisma.post.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await request.json().catch(() => ({}));
  const { title, excerpt, content, coverUrl, published } = body;

  if (!title || !excerpt || !content) {
    return NextResponse.json(
      { error: "Title, excerpt, and content are required." },
      { status: 400 }
    );
  }

  let slug = existing.slug;
  const requestedSlug = slugify(body.slug || "");
  if (requestedSlug && requestedSlug !== existing.slug) {
    let candidate = requestedSlug;
    let suffix = 1;
    while (await prisma.post.findFirst({ where: { slug: candidate, NOT: { id: existing.id } } })) {
      suffix += 1;
      candidate = `${requestedSlug}-${suffix}`;
    }
    slug = candidate;
  }

  const post = await prisma.post.update({
    where: { id },
    data: {
      slug,
      title,
      excerpt,
      content,
      coverUrl: coverUrl || null,
      published: published ?? existing.published,
    },
  });

  return NextResponse.json({ post });
}

export async function DELETE(request, { params }) {
  const unauthorized = await authorize();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const existing = await prisma.post.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await prisma.post.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
