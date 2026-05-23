// Fail-soft image lookups for AI / search-driven features.
// Wikimedia Commons (keyless, CC/PD only) is the default; Pexels is opt-in via
// PEXELS_API_KEY for higher-quality food/lifestyle photos. Like catImages.ts,
// every helper here returns null on any error — a dead API must never break a page.

export type FoundImage = {
  url: string;
  credit: string; // licence + source, e.g. "CC BY-SA 4.0 · Wikimedia Commons"
  href: string; // page where the licence is documented
  alt: string;
};

const COMMONS_API = "https://commons.wikimedia.org/w/api.php";
const PEXELS_API = "https://api.pexels.com/v1/search";

const ua = "NekoClub/1.0 (https://nekoclub.vercel.app; cats educational site)";

async function fetchJson<T>(url: string, init: RequestInit = {}): Promise<T | null> {
  try {
    const res = await fetch(url, {
      ...init,
      headers: { "User-Agent": ua, ...(init.headers ?? {}) },
      // Short timeout via AbortSignal to keep the route fast.
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

type CommonsImageInfo = {
  query?: {
    pages?: Record<
      string,
      {
        title?: string;
        imageinfo?: Array<{
          thumburl?: string;
          descriptionurl?: string;
          extmetadata?: {
            LicenseShortName?: { value?: string };
            ImageDescription?: { value?: string };
            Artist?: { value?: string };
          };
        }>;
      }
    >;
  };
};

type CommonsSearch = {
  query?: { search?: Array<{ title: string }> };
};

/**
 * Look up the first PD/CC image on Wikimedia Commons matching `query`. Returns
 * a 640px thumbnail URL + licence credit. Fails soft to null.
 */
export async function findCommonsImage(query: string): Promise<FoundImage | null> {
  const trimmed = query.trim();
  if (!trimmed) return null;

  // 1. Search Commons for a file matching the query.
  const searchParams = new URLSearchParams({
    action: "query",
    list: "search",
    srsearch: trimmed,
    srnamespace: "6", // File namespace
    srlimit: "1",
    format: "json",
    origin: "*",
  });
  const search = await fetchJson<CommonsSearch>(`${COMMONS_API}?${searchParams}`);
  const title = search?.query?.search?.[0]?.title;
  if (!title) return null;

  // 2. Fetch imageinfo (thumb URL + licence metadata).
  const infoParams = new URLSearchParams({
    action: "query",
    titles: title,
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiurlwidth: "640",
    format: "json",
    origin: "*",
  });
  const info = await fetchJson<CommonsImageInfo>(`${COMMONS_API}?${infoParams}`);
  const pages = info?.query?.pages;
  if (!pages) return null;
  const page = Object.values(pages)[0];
  const ii = page?.imageinfo?.[0];
  if (!ii?.thumburl || !ii?.descriptionurl) return null;

  const licence = ii.extmetadata?.LicenseShortName?.value ?? "Wikimedia Commons";
  return {
    url: ii.thumburl,
    credit: `${licence} · Wikimedia Commons`,
    href: ii.descriptionurl,
    alt: trimmed,
  };
}

type PexelsResponse = {
  photos?: Array<{
    src?: { medium?: string; large?: string };
    url?: string;
    photographer?: string;
    photographer_url?: string;
    alt?: string;
  }>;
};

/**
 * Look up a Pexels photo if PEXELS_API_KEY is set. Returns null otherwise or on
 * any error.
 */
export async function findPexelsImage(query: string): Promise<FoundImage | null> {
  const key = process.env.PEXELS_API_KEY;
  if (!key) return null;
  const trimmed = query.trim();
  if (!trimmed) return null;
  const url = `${PEXELS_API}?per_page=1&query=${encodeURIComponent(trimmed)}`;
  const json = await fetchJson<PexelsResponse>(url, { headers: { Authorization: key } });
  const photo = json?.photos?.[0];
  if (!photo?.src?.medium || !photo.url) return null;
  return {
    url: photo.src.medium,
    credit: `Photo: ${photo.photographer ?? "Pexels"} · Pexels`,
    href: photo.url,
    alt: photo.alt ?? trimmed,
  };
}

/**
 * Try Pexels (if configured) then Wikimedia Commons. Always fail-soft.
 */
export async function findAnyImage(query: string): Promise<FoundImage | null> {
  const pexels = await findPexelsImage(query);
  if (pexels) return pexels;
  return await findCommonsImage(query);
}
