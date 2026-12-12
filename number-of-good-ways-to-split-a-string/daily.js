var maxProduct = function(nums) {
    let first = 0;
    let second = 0;

    for (let num of nums) {
        let val = Math.abs(num);

        if (val > first) {
            second = first;
            first = val;
        } else if (val > second) {
            second = val;
        }
    }

    return first * second * 100000;
};
