function countGoodSubarrays(nums: number[]): number {
  const n = nums.length;
  const nder = new Int32Array(n).fill(n);
  const ndel = new Int32Array(n).fill(-1);
  const st: number[] = [];

  for (let i = 0; i < n; i++) {
    while (st.length && (nums[st.at(-1)!] | nums[i]) > nums[st.at(-1)!]) {
      nder[st.pop()!] = i;
    }
    st.push(i);
  }

  st.length = 0;

  for (let i = n - 1; i >= 0; i--) {
    while (
      st.length &&
      ((nums[st.at(-1)!] | nums[i]) > nums[st.at(-1)!] ||
        nums[i] === nums[st.at(-1)!])
    ) {
      ndel[st.pop()!] = i;
    }
    st.push(i);
  }

  let ans = 0;
  for (let i = 0; i < n; i++) {
    ans += (nder[i] - i) * (i - ndel[i]);
  }
  return ans;
}
