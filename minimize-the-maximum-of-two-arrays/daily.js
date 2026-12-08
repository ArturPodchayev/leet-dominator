/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function(nums) {
    const n = nums.length;
    if (n == 1) return 0;
    let sum = 0;
    for (let n of nums) sum += n;
    let minIdx = 0;
    let prefixSum = 0;
    let count = 0;
    let avgDiff = Number.MAX_SAFE_INTEGER;
    for (let i = 0; i < nums.length; i++) {
        count++;
        prefixSum += nums[i];
        let suffixSum = sum - prefixSum;
        let prefixAvg = Math.floor(prefixSum / count), suffixAvg = Math.floor(suffixSum / (n - count));
        if (n - count === 0) suffixAvg = 0;
        let currentDiff = Math.abs(prefixAvg - suffixAvg);
        if (avgDiff > currentDiff) {
            avgDiff = currentDiff;
            minIdx = i;
        }
    }

    return minIdx;
    
};
