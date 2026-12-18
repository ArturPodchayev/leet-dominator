/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @param {number} k
 * @return {number}
 */
var minimumCost = function(nums, cost, k) {
    const n = nums.length;

    const prefixNums = new Array(n + 1).fill(0);
    const prefixCost = new Array(n + 1).fill(0);

    for (let i = 0; i < n; i++) {
        prefixNums[i + 1] = prefixNums[i] + nums[i];
        prefixCost[i + 1] = prefixCost[i] + cost[i];
    }

    const dp = new Array(n + 1).fill(Infinity);
    dp[n] = 0;

    for (let i = n - 1; i >= 0; i--) {
        for (let j = i; j < n; j++) {
            const sumNums = prefixNums[j + 1];
            const sumCost = prefixCost[j + 1] - prefixCost[i];

            const currentCost =
                sumNums * sumCost +
                k * (prefixCost[n] - prefixCost[i]) +
                dp[j + 1];

            dp[i] = Math.min(dp[i], currentCost);
        }
    }

    return dp[0];
};
