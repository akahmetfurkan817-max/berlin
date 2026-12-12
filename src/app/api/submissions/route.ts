import { NextResponse } from "next/server";
import {
  readSubmissions,
  appendSubmission,
  markSubmissionReviewed,
  deleteSubmission,
} from "@/lib/cmsServerStore";

export async function GET() {
  try {
    const submissions = await readSubmissions();
    return NextResponse.json({ submissions });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load submissions" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body?.name || !body?.email || !body?.type) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    const created = await appendSubmission({
      type: body.type,
      name: String(body.name),
      phone: String(body.phone || ""),
      email: String(body.email),
      extra: body.extra ? String(body.extra) : undefined,
      city: body.city ? String(body.city) : undefined,
      budget: body.budget ? String(body.budget) : undefined,
      experience: body.experience ? String(body.experience) : undefined,
      storeStatus: body.storeStatus ? String(body.storeStatus) : undefined,
      position: body.position ? String(body.position) : undefined,
      preferredBranch: body.preferredBranch ? String(body.preferredBranch) : undefined,
      subject: body.subject ? String(body.subject) : undefined,
      message: body.message ? String(body.message) : undefined,
    });
    return NextResponse.json({ submission: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save submission" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body?.id) {
      return NextResponse.json({ error: "Missing submission id" }, { status: 400 });
    }
    await markSubmissionReviewed(String(body.id));
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update submission" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const body = await req.json();
    if (!body?.id) {
      return NextResponse.json({ error: "Missing submission id" }, { status: 400 });
    }
    await deleteSubmission(String(body.id));
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to delete submission" },
      { status: 500 }
    );
  }
}
