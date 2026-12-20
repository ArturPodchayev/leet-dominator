/**
 * @param {number[]} nums
 * @return {number}
 */
var subArrayRanges = function(nums) {

     function nextGreater(nums) {
        const n = nums.length;
        const st = [];
        const nge = new Array(n);

        for (let i = n - 1; i >= 0; i--) {
            // maintain a decreasing stack
            while (st.length && nums[st[st.length - 1]] < nums[i]) {
                st.pop();
            }
            nge[i] = st.length === 0 ? n : st[st.length - 1];
            st.push(i);
        }

        return nge;
    }

    function prevGreater(nums) {
        const n = nums.length;
        const st = [];
        const pge = new Array(n);

        for (let i = 0; i < n; i++) {
            while (st.length && nums[st[st.length - 1]] <= nums[i]) {
                st.pop();
            }
            pge[i] = st.length === 0 ? -1 : st[st.length - 1];
            st.push(i);
        }

        return pge;
    }

    function prevSmaller(arr) {
        const n = arr.length;
        const st = [];
        const ans = new Array(n);

        for (let i = 0; i < n; i++) {
            while (st.length && arr[st[st.length - 1]] >= arr[i]) {
                st.pop();
            }
            ans[i] = st.length === 0 ? -1 : st[st.length - 1];
            st.push(i);
        }

        return ans;
    }

    function nextSmaller(arr) {
        const n = arr.length;
        const st = [];
        const ans = new Array(n);

        for (let i = n - 1; i >= 0; i--) {
            while (st.length && arr[st[st.length - 1]] > arr[i]) {
                st.pop();
            }
            ans[i] = st.length === 0 ? n : st[st.length - 1];
            st.push(i);
        }

        return ans;
    }



      const n = nums.length;
        const nge = nextGreater(nums);
        const pge = prevGreater(nums);
        const nse = nextSmaller(nums);
        const pse = prevSmaller(nums);

        let largest = 0, smallest = 0;

        for (let i = 0; i < n; i++) {
            const left = i - pge[i];
            const right = nge[i] - i;
            largest += left * right * nums[i];
        }

        for (let i = 0; i < n; i++) {
            const left = i - pse[i];
            const right = nse[i] - i;
            smallest += left * right * nums[i];
        }

        return largest - smallest;
    }
