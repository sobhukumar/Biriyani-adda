import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  readSiteData,
  writeSiteData,
  type OfferItem,
  type SiteContent,
} from "@/lib/store";
import type { MenuCategory } from "@/data/menu";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = await readSiteData();
  return NextResponse.json(data);
}

export async function PUT(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      categories?: MenuCategory[];
      offers?: OfferItem[];
      content?: SiteContent;
    };

    const current = await readSiteData();
    const updated = {
      ...current,
      categories: body.categories ?? current.categories,
      offers: body.offers ?? current.offers,
      content: body.content ?? current.content,
    };

    await writeSiteData(updated);
    return NextResponse.json({ ok: true, data: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to save changes." },
      { status: 400 }
    );
  }
}
