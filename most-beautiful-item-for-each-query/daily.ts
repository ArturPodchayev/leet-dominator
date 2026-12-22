function minDeletion(s: string, k: number): number {
  const freqMap: Record<string, number> = {};

  // Count frequency of each character
  for (const char of s) {
    freqMap[char] = (freqMap[char] || 0) + 1;
  }

  const frequencies = Object.values(freqMap);

  // If already within k distinct characters, no deletions needed
  if (frequencies.length <= k) return 0;

  // Sort frequencies in ascending order
  frequencies.sort((a, b) => a - b);

  const toRemove = frequencies.length - k;
  let deletions = 0;

  for (let i = 0; i < toRemove; i++) {
    deletions += frequencies[i];
  }

  return deletions;
}
