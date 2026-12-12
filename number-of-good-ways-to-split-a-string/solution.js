/**
 * @param {string} s
 * @return {number}
 */
const numSplits = s => {
    const leftMap = new Map();
    const rightMap = new Map();
    
    for (let i = 0; i < s.length; i++) {
        rightMap.set(
            s[i],
            (rightMap.get(s[i]) || 0) + 1
        )
    }


    let res = 0;
    for (let i = 0; i < s.length; i ++) {
        leftMap.set(
            s[i],
            (leftMap.get(s[i]) || 0) + 1
        )

        const prevRightMap =  rightMap.get(s[i]) - 1;
        if (prevRightMap > 0) {
            rightMap.set(
                s[i],
                prevRightMap
            )
        } else {
            rightMap.delete(s[i])
        }


        if (i === s.length - 1) continue;


        res += Number(rightMap.size === leftMap.size)
    }

    return res;
};
