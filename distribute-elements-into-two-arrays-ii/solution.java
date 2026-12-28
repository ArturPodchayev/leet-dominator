class Solution {
    public int[] resultArray(int[] nums) {
        int n = nums.length;
        List<Integer> arr1 = new ArrayList<>();
        List<Integer> arr2 = new ArrayList<>();
        List<Integer> sarr1 = new ArrayList<>();
        List<Integer> sarr2 = new ArrayList<>();
        arr1.add(nums[0]);
        arr2.add(nums[1]);
        sarr1.add(nums[0]);
        sarr2.add(nums[1]);
        int n1 = 1;
        int n2 = 1;
        for (int i = 2; i < n; i++) {
            int idx1 = bs(sarr1, nums[i], n1);
            int idx2 = bs(sarr2, nums[i], n2);
            int c1 = n1 - idx1;
            int c2 = n2 - idx2;
            if (c1 > c2) {
                arr1.add(nums[i]);
                sarr1.add(idx1, nums[i]);
                n1++;
            } else if (c2 > c1) {
                arr2.add(nums[i]);
                sarr2.add(idx2, nums[i]);
                n2++;
            } else {
                if (n1 > n2) {
                    arr2.add(nums[i]);
                    sarr2.add(idx2,nums[i]);
                    n2++;
                } 
                else {
                    arr1.add(nums[i]);
                    sarr1.add(idx1,nums[i]);
                    n1++;
                }
            }
        }
        int idx = 0;
        for (int e : arr1)
            nums[idx++] = e;
        for (int e : arr2)
            nums[idx++] = e;
        return nums;

    }

    public int bs(List<Integer> arr, int val, int n) {
        int left = 0;
        int right = n - 1;
        while (left <= right) {
            int mid = left + (right-left) / 2;
            if (arr.get(mid) <= val)
                left = mid + 1;
            else
                right = mid - 1;
        }
        return left;
    }
}
