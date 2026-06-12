import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const posts = await prisma.blog.findMany({ orderBy: { createdAt: "desc" } });
    return NextResponse.json({ success: true, posts });
  } catch {
    return NextResponse.json({ success: false, error: "Failed to fetch posts." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const post = await prisma.blog.create({
      data: {
        title: body.title,
        slug: body.slug,
        excerpt: body.excerpt,
        content: body.content,
        category: body.category,
        author: body.author,
      },
    });
    return NextResponse.json({ success: true, post });
  } catch {
    return NextResponse.json({ success: false, error: "Failed to create post." }, { status: 500 });
  }
}
