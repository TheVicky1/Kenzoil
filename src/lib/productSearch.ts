import { Product, Category, categories, products } from "./products";

/**
 * Normalizes text for consistent comparison:
 * - Lowercase
 * - Trim whitespace
 * - Normalize multiple spaces
 * - Normalize hyphens (e.g. 15W-40 -> 15w40 and 15w-40)
 */
export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[\s\-_]+/g, " ");
}

/**
 * Strip non-alphanumeric for code/grade comparisons (e.g., "15W-40" -> "15w40")
 */
export function compactCode(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/**
 * Calculates Levenshtein distance for fuzzy matching
 */
function levenshteinDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const matrix: number[][] = [];

  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1,     // insertion
          matrix[i - 1][j] + 1      // deletion
        );
      }
    }
  }

  return matrix[b.length][a.length];
}

export interface ScoredProduct {
  product: Product;
  score: number;
}

/**
 * Weighted relevance search engine for KenzOil product catalogue.
 * Prioritizes:
 * 1. Category match (exact & prefix) - e.g. "ind" strongly boosts Industrial products
 * 2. Product Name match (exact & prefix & token)
 * 3. Structured Grades / Specifications (e.g. "15W40", "DOT 4")
 * 4. Subtitle / Product Role
 * 5. Applications
 * 6. Descriptions (low weight to avoid false positives)
 * 7. Fuzzy typo matching (only when no exact matches exist or as subtle tie-breaker)
 */
export function searchProducts(
  query: string,
  allProducts: Product[] = products,
  allCategories: Category[] = categories
): Product[] {
  const trimmed = query.trim();
  if (!trimmed) return allProducts;

  const rawQuery = trimmed.toLowerCase();
  const normQuery = normalizeText(trimmed);
  const compactQ = compactCode(trimmed);
  const queryTokens = normQuery.split(" ").filter((t) => t.length > 0);

  // Map category slug to name and synonyms
  const categoryMap = new Map<string, { name: string; slug: string; words: string[] }>();
  for (const cat of allCategories) {
    const catWords = normalizeText(cat.name).split(" ");
    categoryMap.set(cat.slug, {
      name: cat.name.toLowerCase(),
      slug: cat.slug.toLowerCase(),
      words: [cat.slug.toLowerCase(), ...catWords],
    });
  }

  const scored: ScoredProduct[] = [];

  for (const product of allProducts) {
    let score = 0;
    const catInfo = categoryMap.get(product.category);

    const normName = normalizeText(product.name);
    const compactName = compactCode(product.name);
    const nameTokens = normName.split(" ");
    // Also remove brand prefix "kenzoil " if present for matching
    const unbrandedName = normName.replace(/^kenzoil\s+/, "");
    const unbrandedTokens = unbrandedName.split(" ");

    const normSubtitle = normalizeText(product.subtitle);
    const subtitleTokens = normSubtitle.split(" ");

    // 1. CATEGORY MATCHING (Highest priority for category terms/prefixes like "ind", "industrial", "auto", "textile")
    if (catInfo) {
      // Exact category slug or category name match
      if (
        catInfo.slug === normQuery ||
        catInfo.name === normQuery ||
        catInfo.name.replace(" lubricants", "").replace(" oil", "") === normQuery
      ) {
        score += 150;
      }
      // Category prefix match (e.g. "ind" is a prefix of "industrial", "auto" is a prefix of "automotive")
      else if (
        catInfo.slug.startsWith(normQuery) ||
        catInfo.words.some((w) => w.startsWith(normQuery))
      ) {
        score += 100;
      }
      // Category contains query substring
      else if (catInfo.slug.includes(normQuery) || catInfo.name.includes(normQuery)) {
        score += 70;
      }
    }

    // 2. PRODUCT NAME MATCHING (Word-boundary prefix matching)
    if (normName === normQuery || unbrandedName === normQuery) {
      score += 120;
    } else if (normName.startsWith(normQuery) || unbrandedName.startsWith(normQuery)) {
      score += 90;
    } else if (
      nameTokens.some((t) => t.startsWith(normQuery)) ||
      unbrandedTokens.some((t) => t.startsWith(normQuery))
    ) {
      score += 75;
    } else if (
      nameTokens.some((t) => t.includes(normQuery)) &&
      normQuery.length >= 4
    ) {
      // Only reward internal substring if query is at least 4 chars long
      score += 10;
    }

    // 3. GRADE & COMPACT SPECIFICATION MATCH (e.g. 15W-40, 20W50, DOT 4, EP 80W-90)
    const hasDigit = /\d/.test(compactQ);
    if (hasDigit && compactQ.length >= 3) {
      if (compactName.includes(compactQ)) {
        score += 85;
      }
      if (product.grades) {
        for (const grade of product.grades) {
          const compGrade = compactCode(grade);
          if (compGrade === compactQ) {
            score += 95;
          } else if (compGrade.includes(compactQ)) {
            score += 70;
          }
        }
      }
    }

    // 4. SUBTITLE / PRODUCT ROLE
    if (normSubtitle.startsWith(normQuery)) {
      score += 45;
    } else if (subtitleTokens.some((t) => t.startsWith(normQuery))) {
      score += 35;
    } else if (normSubtitle.includes(normQuery)) {
      score += 20;
    }

    // 5. APPLICATIONS (Specific industrial/automotive equipment)
    let appMatch = false;
    for (const app of product.applications) {
      const normApp = normalizeText(app);
      const appTokens = normApp.split(" ");
      if (appTokens.some((t) => t.startsWith(normQuery))) {
        score += 25;
        appMatch = true;
        break;
      } else if (normApp.includes(normQuery)) {
        score += 15;
        appMatch = true;
        break;
      }
    }

    // 6. MULTI-TOKEN MATCH (if query contains multiple words e.g. "industrial gear" or "diesel engine")
    if (queryTokens.length > 1) {
      let tokensMatched = 0;
      for (const qToken of queryTokens) {
        if (
          nameTokens.some((t) => t.startsWith(qToken)) ||
          (catInfo && catInfo.words.some((w) => w.startsWith(qToken))) ||
          subtitleTokens.some((t) => t.startsWith(qToken))
        ) {
          tokensMatched++;
        }
      }
      if (tokensMatched === queryTokens.length) {
        score += 60; // All tokens matched structured fields
      } else if (tokensMatched > 0) {
        score += tokensMatched * 20;
      }
    }

    // 7. DESCRIPTIONS (Restrained weight to prevent description text from overpowering category or title)
    const normDesc = normalizeText(product.description);
    if (normDesc.includes(normQuery)) {
      // Only give a modest bump if there's already some relevance or small standalone match
      score += 8;
    }

    // 8. FUZZY TYPO TOLERANCE (for queries >= 4 chars with no or minimal exact score)
    if (score < 40 && rawQuery.length >= 4) {
      // Check category name fuzzy
      if (catInfo) {
        for (const w of catInfo.words) {
          if (Math.abs(w.length - rawQuery.length) <= 2) {
            const dist = levenshteinDistance(rawQuery, w);
            if (dist <= 2) {
              score += 30; // Typo match on category!
              break;
            }
          }
        }
      }
      // Check product name tokens fuzzy
      for (const t of unbrandedTokens) {
        if (Math.abs(t.length - rawQuery.length) <= 2 && t.length >= 4) {
          const dist = levenshteinDistance(rawQuery, t);
          if (dist <= 2) {
            score += 25; // Typo match on product name token!
            break;
          }
        }
      }
    }

    if (score > 0) {
      scored.push({ product, score });
    }
  }

  // Sort descending by score. If score is equal, preserve predictable order by name
  scored.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return a.product.name.localeCompare(b.product.name);
  });

  return scored.map((s) => s.product);
}

/**
 * Provides search suggestions/autocomplete ranked using the same relevance engine
 */
export function getSearchSuggestions(
  query: string,
  allCategories: Category[] = categories,
  allProducts: Product[] = products,
  limit: number = 5
): Array<{ label: string; type: "category" | "product"; slug: string }> {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed || trimmed.length < 2) return [];

  const suggestions: Array<{ label: string; type: "category" | "product"; slug: string; score: number }> = [];

  // Match categories
  for (const cat of allCategories) {
    const catSlug = cat.slug.toLowerCase();
    const catName = cat.name.toLowerCase();
    let score = 0;
    if (catSlug.startsWith(trimmed) || catName.startsWith(trimmed)) {
      score = 100;
    } else if (catSlug.includes(trimmed) || catName.includes(trimmed)) {
      score = 70;
    } else if (trimmed.length >= 4 && levenshteinDistance(trimmed, catSlug) <= 2) {
      score = 30;
    }

    if (score > 0) {
      suggestions.push({
        label: cat.name,
        type: "category",
        slug: cat.slug,
        score,
      });
    }
  }

  // Match products
  const scoredProducts = searchProducts(query, allProducts, allCategories);
  for (const prod of scoredProducts.slice(0, limit)) {
    suggestions.push({
      label: prod.name,
      type: "product",
      slug: prod.slug,
      score: 50,
    });
  }

  // Sort and limit
  suggestions.sort((a, b) => b.score - a.score);
  return suggestions.slice(0, limit).map(({ label, type, slug }) => ({ label, type, slug }));
}

/**
 * Returns categories that match the search query, ranked by relevance
 */
export function searchCategories(
  query: string,
  allCategories: Category[] = categories
): Category[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return [];

  const normQuery = normalizeText(trimmed);

  const matched: Array<{ category: Category; score: number }> = [];

  for (const cat of allCategories) {
    const slug = cat.slug.toLowerCase();
    const name = cat.name.toLowerCase();
    const shortName = name.replace(" lubricants", "").replace(" oil", "");
    const words = name.split(" ");
    let score = 0;

    if (slug === normQuery || shortName === normQuery || name === normQuery) {
      score = 150;
    } else if (slug.startsWith(normQuery) || shortName.startsWith(normQuery)) {
      score = 100;
    } else if (words.some((w) => w.startsWith(normQuery))) {
      score = 90;
    } else if (slug.includes(normQuery) || name.includes(normQuery)) {
      score = 60;
    } else if (trimmed.length >= 4 && levenshteinDistance(trimmed, slug) <= 2) {
      score = 40;
    }

    if (score > 0) {
      matched.push({ category: cat, score });
    }
  }

  matched.sort((a, b) => b.score - a.score);
  return matched.map((m) => m.category);
}
