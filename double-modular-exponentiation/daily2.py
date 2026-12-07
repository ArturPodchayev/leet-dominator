/**
 * @param {string} hamsters
 * @return {number}
 */
var minimumBuckets = function(hamsters) {

    const n = hamsters.length;
    let count = 0;
    let lastBucketIdx = -2;

    for (let i = 0; i < n; i++) {
        if (hamsters[i] !== 'H') continue;

        // already covered by the previous bucket
        if (lastBucketIdx === i - 1) continue;

        const left = hamsters[i - 1] ?? 'H';
        const right = hamsters[i + 1] ?? 'H';

        // no available adjacent empty cell
        if (left === 'H' && right === 'H') return -1;

        // we place bucket on the left if the right is unavailable
        if (left === '.' && right === 'H') {
            lastBucketIdx = i - 1;
        } else {
            lastBucketIdx = i + 1;
        }

        count++;
    }

    return count;
};
