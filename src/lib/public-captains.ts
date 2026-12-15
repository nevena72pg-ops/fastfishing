import "server-only";
import { captains, type Captain } from "@/content/home";

type CaptainRow = { slug: string; display_name: string; active: boolean };
const databaseSlug: Record<string, string> = { backo: "backo-petar-radulovic" };

// Only reviewed editorial profiles are public. The database supplies the
// current display name and active status; private contact data stays server-side.
export async function loadPublicCaptains(): Promise<Captain[]> {
  const reviewed = captains.filter(c => c.slug && c.image && c.introduction);
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.warn("Captain directory: Supabase configuration unavailable.");
    return reviewed;
  }
  try {
    const params = new URLSearchParams({ select: "slug,display_name,active" });
    const response = await fetch(`${url.replace(/\/$/, "")}/rest/v1/captains?${params}`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) throw new Error("Captain directory request failed");
    const rows: unknown = await response.json();
    if (!Array.isArray(rows) || !rows.every((r: unknown) => {
      if (!r || typeof r !== "object") return false;
      const row = r as Partial<CaptainRow>;
      return typeof row.slug === "string" && typeof row.display_name === "string" && typeof row.active === "boolean";
    })) throw new Error("Invalid captain directory response");
    const bySlug = new Map((rows as CaptainRow[]).map(row => [row.slug, row]));
    return reviewed.flatMap(captain => {
      const slug = captain.slug!;
      const row = bySlug.get(databaseSlug[slug] || slug);
      if (!row?.active) return [];
      return [{ ...captain, name: { en: row.display_name, cg: row.display_name } }];
    });
  } catch {
    // Preserve the existing editorial directory during a temporary outage.
    // The existing inquiry flow independently validates the active captain.
    console.warn("Captain directory: live data unavailable; using reviewed profiles.");
    return reviewed;
  }
}
