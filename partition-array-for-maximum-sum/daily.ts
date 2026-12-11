function canMakeSubsequence(s: string, t: string): boolean {
    const n = s.length;
    const m = t.length;

    if (n > m) return false;

    const left = new Array(n).fill(-1);
    let i = 0;
    for (let j = 0; j < m && i < n; j++) {
        if (s[i] === t[j]) {
            left[i] = j;
            i++;
        }
    }

    if (i === n) return true;

    const right = new Array(n).fill(-1);
    i = n - 1;
    for (let j = m - 1; j >= 0 && i >= 0; j--) {
        if (s[i] === t[j]) {
            right[i] = j;
            i--;
        }
    }

    for (let k = 0; k < n; k++) {
        let leftPos = -1;
        if (k > 0) {
            if (left[k - 1] === -1) continue;
            leftPos = left[k - 1];
        }

        let rightPos = m;
        if (k < n - 1) {
            if (right[k + 1] === -1) continue;
            rightPos = right[k + 1];
        }

        if (leftPos + 1 < rightPos) {
            return true;
        }
    }

    return false;
}
