import type { SearchItem } from "./searchIndex";

function normalize(s: string) {
  return s.toLowerCase().trim();
}

function scoreCandidate(query: string, candidate: string): number {
  query = normalize(query);
  candidate = normalize(candidate);
  if (!query) return 0;

  // strong boost for direct substring match
  if (candidate.includes(query)) return 100 + query.length;

  // cheap fuzzy: letters in order
  let qi = 0;
  let score = 0;

  for (let i = 0; i < candidate.length && qi < query.length; i++) {
    if (candidate[i] === query[qi]) {
      qi++;
      score += 2;
    } else {
      score -= 0.06;
    }
  }

  return qi === query.length ? Math.max(1, score) : 0;
}

export function searchItems(items: SearchItem[], query: string, limit = 12) {
  const q = normalize(query);
  if (!q) return [];

  return items
    .map((item) => {
      const haystack = [item.title, item.description ?? "", ...(item.keywords ?? [])].join(" ");
      const score = scoreCandidate(q, haystack);
      return { item, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.item);
}
