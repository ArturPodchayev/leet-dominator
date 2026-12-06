// 0ms - Beats 100%

impl Solution {
    pub fn max_sum_of_three_subarrays(nums: Vec<i32>, k: i32) -> Vec<i32> {
        let k = k as usize;
        let mut sums     = (0, 0, 0);
        let mut max_sums = (0, 0, 0);
        let mut max_idxs = (0, (0, 0), (0, 0, 0));

        sums.0 = nums[0    ..k     - 1].iter().sum();
        sums.1 = nums[k    ..k * 2 - 1].iter().sum();
        sums.2 = nums[k * 2..k * 3 - 1].iter().sum();

        for i in 0..=nums.len() - k * 3 {
            sums.0 += nums[i + k     - 1];
            sums.1 += nums[i + k * 2 - 1];
            sums.2 += nums[i + k * 3 - 1];

            // Update best sum for first window?
            if sums.0 > max_sums.0 {
                max_sums.0 = sums.0;
                max_idxs.0 = i;
            }

            // Update best combined sum and indices for first and second window?
            if max_sums.0 + sums.1 > max_sums.1 {
                max_sums.1 = max_sums.0 + sums.1;
                max_idxs.1 = (max_idxs.0, i + k);
            }

            // Update best combined sum and indices for all windows?
            if max_sums.1 + sums.2 > max_sums.2 {
                max_sums.2 = max_sums.1 + sums.2;
                max_idxs.2 = (max_idxs.1.0, max_idxs.1.1, i + k * 2);
            }

            sums.0 -= nums[i        ];
            sums.1 -= nums[i + k    ];
            sums.2 -= nums[i + k * 2];
        }

        vec![max_idxs.2.0 as i32,
             max_idxs.2.1 as i32, 
             max_idxs.2.2 as i32]
    }
}  
