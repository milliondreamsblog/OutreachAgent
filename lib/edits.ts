// Pure string utilities — safe to import from both server actions and
// client components.

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev: number[] = Array.from({ length: b.length + 1 }, (_, i) => i);
  let curr: number[] = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    [prev, curr] = [curr, prev];
  }
  return prev[b.length];
}

/** Normalized edit distance: 0 = untouched, 1 = completely rewritten. */
export function editRatio(original: string, edited: string): number {
  const maxLen = Math.max(original.length, edited.length);
  if (!maxLen) return 0;
  return Math.min(1, levenshtein(original, edited) / maxLen);
}
