function minimumCost(nums: number[], cost: number[], k: number): number {

    const rangeSum = (arr: number[]): number[] => {
        const res: number[] = [arr[0]];
        for (let i = 1; i < arr.length; i++) {
            res[i] = arr[i] + res[i - 1];
        }
        return res;
    }

    const rangeNumsSum = rangeSum(nums);
    const rangeCostSum = rangeSum(cost);

    const findSumInRange = (i: number, j: number, arr: number[]): number => {
        if (i === 0) return arr[j];
        return arr[j] - arr[i - 1];
    }

    const findCost = (l: number, r: number): number => {
        const numsSum = findSumInRange(0, r, rangeNumsSum);
        const costSum = findSumInRange(l, r, rangeCostSum);
        const sum = (numsSum * costSum) + (k * costSum);
        return sum;
    }

    const dpMin: number[] = [];
    const lastLength = nums.length - 1;
    dpMin[lastLength] = findCost(lastLength, lastLength);
    for (let i = nums.length - 2; i >= 0; i--) {
        let temp = Number.MAX_SAFE_INTEGER;
        for (let n = 0; (i + n) <= nums.length - 1; n++) {
            if ((i + n) < nums.length - 1) {
                temp = Math.min(
                    temp,
                    findCost(i, i + n) +
                    dpMin[i + n + 1] +
                    k *
                    findSumInRange(i + n + 1, nums.length - 1, rangeCostSum),
                );
            } else temp = Math.min(temp, findCost(i, i + n));
        }
        dpMin[i] = temp;
    }
    return dpMin[0];

};
