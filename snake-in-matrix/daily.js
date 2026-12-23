/**
 * @param {string} s
 * @return {number}
 */
var appealSum = function (s) {
    const n = s.length
    let totalAppeal = 0
    let currAppeal = 0
    const charLastFoundIdx = new Array(26).fill(-1)

    for (let i = 0; i < n; i++) {
        let appeal = currAppeal
        const charIdx = s[i].charCodeAt(0) - 'a'.charCodeAt(0)
        appeal += i - charLastFoundIdx[charIdx]
        charLastFoundIdx[charIdx] = i
        currAppeal = appeal
        totalAppeal += appeal
    }

    return totalAppeal
};
