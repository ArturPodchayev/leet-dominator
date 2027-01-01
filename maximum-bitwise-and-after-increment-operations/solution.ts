function maximumAND(nums: number[], k: number, m: number): number {
    let a = 0;
    const n = nums.length;
    const c = new Array<number>(n);

    const highestBit = (x: number): number => 1 << (31 - Math.clz32(x));

    const nthElement = (arr: number[], k: number, n: number): void => {
        let l = 0, r = n - 1;
        while (l < r) {
            const pivot = arr[(l + r) >>> 1];
            let i = l, j = r;
            while (i <= j) {
                while (arr[i] < pivot) i++;
                while (arr[j] > pivot) j--;
                if (i <= j) {
                    const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
                    i++; j--;
                }
            }
            if (k <= j) r = j;
            else if (k >= i) l = i;
            else return;
        }
    };

    for (let i = 30; i >= 0; --i) {
        const t = a | (1 << i);

        for (let j = 0; j < n; ++j) {
            const v = nums[j];
            const r = t & ~v;
            if (r === 0) {
                c[j] = 0;
            } else {
                const h = highestBit(r);
                c[j] = ((v & ~(h * 2 - 1)) | h | (t & (h - 1))) - v;
            }
        }

        if (m < n) nthElement(c, m - 1, n);

        let s = 0;
        for (let j = 0; j < m; ++j) {
            s += c[j];
            if (s > k) break;
        }
        if (s <= k) a = t;
    }

    return a;
}
