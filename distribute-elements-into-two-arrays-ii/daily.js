/**
 * @param {number[]} lights
 * @return {number}
 */
var minLights = function(lights) {
    const n = lights.length;
    let fill = 0;
    for (let i = 0; i < n; ++i) {
        if (lights[i] > 0) fill = Math.max(fill, lights[i] + 1);
        if (lights[i] === 0 && fill > 0) lights[i] = -1;
        if (fill > 0) --fill;
    }
    fill = 0;
    for (let i = n - 1; i >= 0; --i) {
        if (lights[i] > 0) fill = Math.max(fill, lights[i] + 1);
        if (lights[i] === 0 && fill > 0) lights[i] = -1;
        if (fill > 0) --fill;
    }

    let count = 0;
    let result = 0;
    for (let i = 0; i <= n; ++i) {
        if (lights[i] === 0) ++count;
        else if (count > 0) {
            result += Math.ceil(count / 3);
            count = 0;
        }
    }

    return result;
};
