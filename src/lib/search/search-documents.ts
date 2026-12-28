import type { SearchDocument } from "@/types/search";

function normalize(value: string): string {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

function scoreField(fieldValue: string, term: string): number {
  const value = normalize(fieldValue);
  if (!value) return 0;
  if (value === term) return 100;
  if (value.startsWith(term)) return 80;
  const words = value.split(/[^a-z0-9_./-]+/).filter(Boolean);
  if (words.includes(term)) return 70;
  if (words.some((w) => w.startsWith(term))) return 55;
  if (value.includes(term)) return 35;
  return 0;
}

/**
 * Ranks the corpus against a query and returns the top matches.
 *
 * Key accuracy rules:
 * 1. Every query term must match somewhere in the document's title,
 *    keywords, or description. This stops "git rebase" or "gh pr create"
 *    from matching unrelated pages just because they contain "git" or "create".
 * 2. Exact full-phrase matches on title or command keywords receive a
 *    strong boost so looking up an exact command always surfaces it first.
 */
export function searchDocuments(
  query: string,
  documents: SearchDocument[],
  limit = 10
): SearchDocument[] {
  const trimmed = normalize(query);
  if (!trimmed) return [];

  const terms = trimmed.split(/\s+/).filter(Boolean);

  return documents
    .map((doc) => {
      const titleNorm = normalize(doc.title);
      const descNorm = normalize(doc.description);
      const keywordsNorm = (doc.keywords ?? []).map(normalize);

      let termSum = 0;
      let matchedAllTerms = true;

      for (const term of terms) {
        const titleScore = scoreField(titleNorm, term) * 2.2;
        const keywordScore =
          keywordsNorm.length > 0
            ? Math.max(...keywordsNorm.map((k) => scoreField(k, term))) * 1.6
            : 0;
        const descriptionScore = scoreField(descNorm, term) * 0.5;
        const best = Math.max(titleScore, keywordScore, descriptionScore);

        if (best === 0) {
          matchedAllTerms = false;
          break;
        }
        termSum += best;
      }

      if (!matchedAllTerms) {
        return { doc, score: 0 };
      }

      let phraseBoost = 0;
      if (titleNorm === trimmed) phraseBoost += 500;
      else if (titleNorm.startsWith(trimmed)) phraseBoost += 250;
      else if (titleNorm.includes(trimmed)) phraseBoost += 140;

      if (keywordsNorm.includes(trimmed)) phraseBoost += 420;
      else if (keywordsNorm.some((k) => k.startsWith(trimmed))) phraseBoost += 220;
      else if (keywordsNorm.some((k) => k.includes(trimmed))) phraseBoost += 120;

      if (descNorm.includes(trimmed)) phraseBoost += 30;

      // Slight preference for dedicated lessons/commands over glossary entries on ties
      const categoryTiebreak =
        doc.category === "Command" ? 12 : doc.category === "GitHub" ? 10 : doc.category === "Lesson" ? 8 : 0;

      return { doc, score: termSum + phraseBoost + categoryTiebreak };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((result) => result.doc);
}
