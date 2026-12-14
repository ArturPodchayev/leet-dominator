/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var maximumsSplicedArray = function(nums1, nums2) {
    let diffs = [];
    let sum1 = 0;
    let sum2 = 0;
    let n = nums1.length;
    for(let i =0; i<n; i++) {
        sum1+=nums1[i];
        sum2+=nums2[i];
        diffs.push(nums1[i]- nums2[i]);
    }

    let curMin = 0;
    let curMax = 0;
    let min = Infinity;
    let max = -Infinity;
    for(let diff of diffs) {
        curMax = Math.max(curMax+diff, diff);
        curMin = Math.min(curMin+diff, diff);
        max= Math.max(curMax, max);
        min = Math.min(curMin, min);
    }

    return Math.max(sum1, sum2, sum1-min, sum2+max);

};
