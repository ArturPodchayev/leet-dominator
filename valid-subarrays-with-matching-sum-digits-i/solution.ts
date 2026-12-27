function countValidSubarrays(nums: number[], xd: number): number {
    const n = nums.length;
    let ans = 0;

    let s = 0
    let pre = new Array(n)
    for (let l = 0; l < n; l++) {
        s += nums[l]
        pre[l] = s
    }

    for (let l = 0; l < n; l++) {
        for (let r = l; r < n; r++) {
            const s = pre[r] - (pre[l - 1] ?? 0)
            if (
                s % 10 === xd &&
                +(('' + s)[0]) === xd
            ) {
                ans++;
            }
        }
    }

    return ans;
}
