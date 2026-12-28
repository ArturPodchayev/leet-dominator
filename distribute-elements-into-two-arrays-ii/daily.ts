function minLights(lights: number[]): number {
    const n = lights.length;
    const b = new Array(n).fill(0);

    let reach = -1;
    for (let i = 0; i < n; i++) {
        if (lights[i] !== 0) {
            reach = Math.max(reach, i + lights[i]);
        }
        if (reach >= i) {
            b[i] = 1;
        }
    }

    reach = n + 1;
    for (let i = n - 1; i >= 0; i--) {
        if (lights[i] !== 0) {
            reach = Math.min(reach, i - lights[i]);
        }
        if (reach <= i) {
            b[i] = 1;
        }
    }

    let ans = 0;
    let cnt = 0;

    for (let i = 0; i < n; i++) {
        if (b[i] === 1) {
            if (cnt !== 0) {
                ans += Math.floor((cnt - 1) / 3) + 1;
            }
            cnt = 0;
        } else {
            cnt++;
        }
    }

    if (cnt !== 0) {
        ans += Math.floor((cnt - 1) / 3) + 1;
    }

    return ans;
}
