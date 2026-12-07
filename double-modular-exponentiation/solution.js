/**
 * @param {number[][]} variables
 * @param {number} target
 * @return {number[]}
 */
var getGoodIndices = function(variables, target) {
    const res = [];
    for(let i = 0; i<variables.length; i++) {
        const [a,b,c,d] = variables[i];
        let r1 = BigInt(a) **  BigInt(b);
        r1 %= 10n;
        let r2= r1 **  BigInt(c);
        r2 = r2 % BigInt(d);
        if(Number(r2) === target)
        {
            res.push(i);
        }
    }
    return res;
};
