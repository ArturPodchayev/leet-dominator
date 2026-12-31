/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minimumIncompatibility = function(nums, k) {
    const N = nums.length;

    function bits(x) {
        let ret = 0;
        while (x) {
            ret += (x & 1);
            x = x >> 1;
        }
        return ret;
    }

    function check(x, nums) {
        const seen = Array(17).fill(false);
        for (let i = 0; i < N; i++) {
            if ((1 << i) & x) {
                if (seen[nums[i]]) return false;
                seen[nums[i]] = true;
            }
        }
        return true;
    }

    function calculate(x, nums) {
        let Max = 1, Min = 16;
        for (let i = 0; i < N; i++) {
            if ((1 << i) & x) {
                Max = Math.max(Max, nums[i]);
                Min = Math.min(Min, nums[i]);
            }
        }
        return Max - Min;
    }

    const dp = new Array(1 << N).fill(Number.MAX_SAFE_INTEGER);
    const mp = new Map();
    const requiredSubsetSize = N / k;

    if (requiredSubsetSize === 1) return 0;

    for (let i = 1; i < (1 << N); i++) {
        const b = bits(i);
        if ((b % requiredSubsetSize) === 0 && (b !== requiredSubsetSize || check(i, nums))) {
            if (!mp.has(b)) {
                mp.set(b, []);
            }
            mp.get(b).push(i);
        }
    }

 
    const subsetSizeValues = mp.get(requiredSubsetSize);
    if (!subsetSizeValues || !subsetSizeValues[Symbol.iterator]) {
        return -1;
    }

   
    for (const x of Array.from(subsetSizeValues)) {
        dp[x] = calculate(x, nums);
    }

    let cur = requiredSubsetSize;
    while (cur < N) {
        const currentValues = mp.get(cur);
        if (currentValues && currentValues[Symbol.iterator]) {
            for (const x of Array.from(currentValues)) {
                if (dp[x] === Number.MAX_SAFE_INTEGER) continue;
                const subsetSizeValues = mp.get(requiredSubsetSize);
                if (!subsetSizeValues || !subsetSizeValues[Symbol.iterator]) {
                    continue; 
                }
                for (const y of Array.from(subsetSizeValues)) {
                    if ((x & y) === 0) {
                        dp[x | y] = Math.min(dp[x | y], dp[x] + dp[y]);
                    }
                }
            }
        }
        cur += requiredSubsetSize;
    }

    return dp[(1 << N) - 1] === Number.MAX_SAFE_INTEGER ? -1 : dp[(1 << N) - 1];
};
