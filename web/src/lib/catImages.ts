// Fail-soft TheCatAPI image fetch (keyless). Returns image URLs; on ANY error
// returns [] so a dead API never breaks a page (CLAUDE.md "fail soft everywhere").
const ENDPOINT = "https://api.thecatapi.com/v1/images/search";

export async function getCatImages(count = 1): Promise<string[]> {
  try {
    const res = await fetch(`${ENDPOINT}?limit=${count}`, {
      next: { revalidate: 86400 }, // cache a day; don't refetch per request
    });
    if (!res.ok) return [];
    const data = (await res.json()) as Array<{ url?: string }>;
    return data.map((d) => d.url).filter((u): u is string => Boolean(u));
  } catch {
    return [];
  }
}
