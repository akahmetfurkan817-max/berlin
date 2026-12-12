import { NextResponse } from "next/server";
import { readCmsContent, writeCmsContent } from "@/lib/cmsServerStore";
import type { CmsContent } from "@/lib/cmsTypes";

export async function GET() {
  try {
    const result = await readCmsContent();
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load CMS content" },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  try {
    const body = (await req.json()) as CmsContent;
    if (!body || !Array.isArray(body.products) || !Array.isArray(body.branches)) {
      return NextResponse.json({ error: "Invalid CMS payload" }, { status: 400 });
    }
    const result = await writeCmsContent(body);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save CMS content" },
      { status: 500 }
    );
  }
}
