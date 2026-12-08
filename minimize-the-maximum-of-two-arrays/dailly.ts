function minimumAverageDifference(nums: number[]): number {
    let lowSum = 0;
    const sum = nums.reduce((prev, current) => {
        return prev + current;
    }, 0);
    let min: undefined | number;
    let index = 0;
    for (let i = 0; i < nums.length; i++) {
        lowSum += nums[i];
        const highSum = sum - lowSum;
        const highSumDivisor = i < nums.length - 1 ?
            nums.length - (i + 1) :
            1;
        const result = Math.abs(
            Math.floor(lowSum / (i + 1)) -
            Math.floor(
                highSum / highSumDivisor
            )
        );
        if (i === 0) {
            min = result;
        } else if (result < min) {
            min = result;
            index = i;
        }
    }
    return index;
};
