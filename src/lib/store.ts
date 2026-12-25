import fs from "fs";
import path from "path";
import {
  MENU_COLLECTIONS,
  MENU_DATA,
  type MenuCategory,
  type MenuCollectionInfo,
} from "@/data/menu";
import { RESTAURANT } from "@/data/restaurant";

export interface OfferItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  validUntil?: string;
  active: boolean;
}

export interface SiteContent {
  heroEyebrow: string;
  heroLine1: string;
  heroLine2: string;
  heroSubtitle: string;
  aboutHeadline: string;
  aboutSubtitle: string;
  aboutStory: string;
  openingTime: string | null;
  fssai: string | null;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  instagram: string;
}

export interface SiteData {
  collections: MenuCollectionInfo[];
  categories: MenuCategory[];
  offers: OfferItem[];
  content: SiteContent;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "site-data.json");
const SUPABASE_ROW_ID = "main";

function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return { url, serviceKey };
}

export function isSupabaseEnabled(): boolean {
  return Boolean(getSupabaseConfig());
}

function getInitialData(): SiteData {
  return {
    collections: MENU_COLLECTIONS,
    categories: MENU_DATA,
    offers: [],
    content: {
      heroEyebrow: "The Art of Dum · Jaraka, Odisha",
      heroLine1: "GOOD BIRYANI",
      heroLine2: "TAKES ITS TIME.",
      heroSubtitle:
        "Slow-cooked with patience. Served with warmth. Right here beside NH-16.",
      aboutHeadline: "CRAFTED IN DUM. SERVED BESIDE NH-16.",
      aboutSubtitle:
        "Biryani Adda was born from a simple belief: great biryani cannot be rushed.",
      aboutStory:
        "Every handi at our Jaraka kitchen begins hours before service—layering long-grain basmati, marinated cuts, whole spices, and saffron before sealing the vessel so steam and aroma do the rest. Whether you are a local family, a student, or a traveller passing along NH-16, our kitchen is built to give you a warm, unhurried plate.",
      openingTime: RESTAURANT.hours.openingTime,
      fssai: RESTAURANT.fssai,
      phone: RESTAURANT.phone,
      phoneDisplay: RESTAURANT.phoneDisplay,
      whatsapp: RESTAURANT.whatsapp,
      instagram: RESTAURANT.social.instagram,
    },
  };
}

function readLocalFile(): SiteData {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      const initial = getInitialData();
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), "utf-8");
      return initial;
    }
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(raw) as SiteData;
  } catch {
    return getInitialData();
  }
}

function writeLocalFile(data: SiteData): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
}

function getSupabaseHeaders(serviceKey: string, extra?: Record<string, string>) {
  const headers: Record<string, string> = {
    apikey: serviceKey,
    ...extra,
  };
  // Legacy service_role keys are JWTs (eyJ...) and need Authorization Bearer.
  // New Supabase secret keys (sb_secret_...) must NOT be sent as a Bearer JWT.
  if (!serviceKey.startsWith("sb_secret_")) {
    headers.Authorization = `Bearer ${serviceKey}`;
  }
  return headers;
}

export async function readSiteData(): Promise<SiteData> {
  const supabase = getSupabaseConfig();

  if (supabase) {
    try {
      const res = await fetch(
        `${supabase.url}/rest/v1/site_data?id=eq.${SUPABASE_ROW_ID}&select=data`,
        {
          headers: getSupabaseHeaders(supabase.serviceKey),
          cache: "no-store",
        }
      );

      if (res.ok) {
        const rows = (await res.json()) as Array<{ data: SiteData }>;
        if (rows.length > 0 && rows[0]?.data) {
          return rows[0].data;
        }
        // Seed initial data into Supabase if row does not exist yet
        const seed = readLocalFile();
        await writeSiteData(seed);
        return seed;
      } else {
        const text = await res.text();
        console.error(`Supabase read failed (${res.status}):`, text);
      }
    } catch (err) {
      console.error("Supabase read error:", err);
      // Fall back to local/initial data if Supabase is unreachable
    }
  }

  return readLocalFile();
}

export async function writeSiteData(data: SiteData): Promise<void> {
  const supabase = getSupabaseConfig();

  if (supabase) {
    const res = await fetch(`${supabase.url}/rest/v1/site_data`, {
      method: "POST",
      headers: getSupabaseHeaders(supabase.serviceKey, {
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates,return=minimal",
      }),
      body: JSON.stringify({
        id: SUPABASE_ROW_ID,
        data,
        updated_at: new Date().toISOString(),
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      throw new Error(`Supabase write failed (${res.status}): ${detail}`);
    }
    return;
  }

  writeLocalFile(data);
}
