function longestSubarray(A) {
    const n = A.length;
    const left = new Array(n).fill(1);
    const right = new Array(n).fill(1);

    for (let i = 1; i < n; i++) {
        if (A[i - 1] <= A[i]) {
            left[i] = left[i - 1] + 1;
        }
    }

    for (let i = n - 2; i >= 0; i--) {
        if (A[i] <= A[i + 1]) {
            right[i] = right[i + 1] + 1;
        }
    }

    let res = Math.min(n, Math.max(...left) + 1);

    for (let i = 1; i < n - 1; i++) {
        if (A[i - 1] <= A[i + 1]) {
            res = Math.max(res, left[i - 1] + 1 + right[i + 1]);
        }
    }

    return res;
}
