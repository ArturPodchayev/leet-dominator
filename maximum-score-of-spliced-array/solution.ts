function maximumsSplicedArray(nums1: number[], nums2: number[]): number {
    let left = 0
    let right = 0
    let sumNum1 = 0
    let sumNum2 = 0
    for(const num of nums1) {
        sumNum1 += num
    }
    
    for(const num of nums2) {
        sumNum2 += num
    }
    
    let maxDiff1 = 0
    let diffSum1 = 0
    
    while(right < nums1.length) {
        const curDiff = nums2[right] - nums1[right]
        diffSum1 += curDiff
        if(diffSum1 < 0) {
            left = right
            diffSum1 = 0
        }
        maxDiff1 = Math.max(diffSum1, maxDiff1)
        right++
    }
    let diffSum2 = 0
    right = 0
    let maxDiff2 = 0
    while(right < nums1.length) {
        const curDiff = nums1[right] - nums2[right]
        diffSum2 += curDiff
        if(diffSum2 < 0) {
            left = right
            diffSum2 = 0
        }
        maxDiff2 = Math.max(diffSum2, maxDiff2)
        right++
    }
    
    return Math.max(sumNum1 + maxDiff1, sumNum2 + maxDiff2)
};
