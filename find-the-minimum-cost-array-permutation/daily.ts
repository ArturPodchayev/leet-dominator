function getLongestArithmetic(nums: number[]): number {
  const n = nums.length;
  let maxLen = 2;
  let diff = nums[1] - nums[0];

  for (let l = 0, r = 2; r < n; r++) {
    const curDiff = nums[r] - nums[r - 1];

    if (curDiff === diff) {
      maxLen = Math.max(maxLen, r - l + 1);
      continue;
    }

    const preR = r - 1;
    let tmpR = r;
    let cur = nums[r - 1] + diff;

    while (tmpR + 1 < n && nums[tmpR + 1] - cur === diff) {
      cur = nums[tmpR + 1];
      tmpR++;
    }

    maxLen = Math.max(maxLen, tmpR - l + 1);
    diff = curDiff;
    l = preR;
  }

  return maxLen;
}

function longestArithmetic(nums: number[]): number {
  const forward = getLongestArithmetic(nums);
  nums.reverse();
  return Math.max(forward, getLongestArithmetic(nums));
}
