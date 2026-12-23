function appealSum(s: string): number {
    const last = new Int32Array(26);
    let ans = 0;
    let cur = 0;
    const n = s.length;

    for (let i = 0; i < n; ++i) {
        const c = s.charCodeAt(i) - 97;
        cur += (i + 1 - last[c]);
        ans += cur;
        last[c] = i + 1;
    }

    return ans;
}
