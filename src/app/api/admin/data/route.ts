import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  isSupabaseEnabled,
  readSiteData,
  writeSiteData,
  type OfferItem,
  type SiteContent,
} from "@/lib/store";
import type { MenuCategory } from "@/data/menu";

export const dynamic = "force-dynamic";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = await readSiteData();
  return NextResponse.json(
    { ...data, _storage: isSupabaseEnabled() ? "supabase" : "local" },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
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
    revalidatePath("/");
    revalidatePath("/about");

    return NextResponse.json({
      ok: true,
      storage: isSupabaseEnabled() ? "supabase" : "local",
      data: updated,
    });
  } catch (err) {
    console.error("Admin save failed:", err);
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to save changes.",
      },
      { status: 500 }
    );
  }
}
