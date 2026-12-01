function nthUglyNumber(n: number, a: number, b: number, c: number): number {
    let k = 100;
    let k2 = k*k;
    let aMultiple = a;
    let bMultiple = b;
    let cMultiple = c;
    let nthUglyNumber = 0;
    for (let i = 0; i < n; ++i) {
        if (aMultiple <= bMultiple && aMultiple <= cMultiple) {
            // To bypass the TLE Exception
            if (n - i > k2) {
                let hundredthMultiple = aMultiple + k * a;
                if (hundredthMultiple < bMultiple && hundredthMultiple < cMultiple) {
                    i += k;
                    aMultiple = hundredthMultiple;
                }
            }
            nthUglyNumber = aMultiple;
            if (aMultiple == bMultiple) {
                bMultiple += b;
            }
            if (aMultiple == cMultiple) {
                cMultiple += c;
            }
            aMultiple += a;
        } else if (bMultiple < aMultiple && bMultiple <= cMultiple) {
            // To bypass the TLE Exception
            if (n - i > k2) {
                let hundredthMultiple = bMultiple + k * b;
                if (hundredthMultiple < aMultiple && hundredthMultiple < cMultiple) {
                    i += k;
                    bMultiple = hundredthMultiple;
                }
            }
            nthUglyNumber = bMultiple;
            if (bMultiple == cMultiple) {
                cMultiple += c;
            }
            bMultiple += b;
        } else {
            // To bypass the TLE Exception
            if (n - i > k2) {
                let hundredthMultiple = cMultiple + k * c;
                if (hundredthMultiple < aMultiple && hundredthMultiple < bMultiple) {
                    i += k;
                    cMultiple = hundredthMultiple;
                }
            }
            nthUglyNumber = cMultiple;
            cMultiple += c;
        }
    }
    return nthUglyNumber
};
