/**
 * @param {number[]} nums
 * @param {number} x
 * @return {number}
 */

var countValidSubarrays = function (nums, x) {
  const n = nums.length;
  let ans = 0;

  for (let i = 0; i < n; i++) {
    let prev = 0;
    for (let j = i; j < n; j++) {
      prev += nums[j];
      if (check(prev, x)) {
        ans++;
      }
    }
  }

  return ans;
};

function check(num, x) {
  if (num % 10 !== x) return false;
  while (num >= 10) {
    num = Math.floor(num / 10);
  }
  return num === x;
}
