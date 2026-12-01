function lcm(x, y) {
    return (x * y) / gcd(x, y);
}

function gcd(x, y) {
    while (y) {
        [x, y] = [y, x % y];
    }
    return x;
}

function countUglyNumbers(x, a, b, c) {
    const ab = lcm(a, b);
    const ac = lcm(a, c);
    const bc = lcm(b, c);
    const abc = lcm(ab, c);

    return Math.floor(x / a) + Math.floor(x / b) + Math.floor(x / c)
        - Math.floor(x / ab) - Math.floor(x / ac) - Math.floor(x / bc)
        + Math.floor(x / abc);
}

var nthUglyNumber = function (n, a, b, c) {
    let low = 1, high = 1e18; // A very large number to start with
    while (low < high) {
        let mid = Math.floor((low + high) / 2);
        if (countUglyNumbers(mid, a, b, c) < n) {
            low = mid + 1;
        } else {
            high = mid;
        }
    }
    return low;
};
