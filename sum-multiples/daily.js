/**
 * @param {number} n
 * @return {number}
 */
var bulbSwitch = function(n) {
    let i = 0, s = 0
    while(s <= n) {
        s += 2 * i + 1
        i++
    }
    return i - 1
};
