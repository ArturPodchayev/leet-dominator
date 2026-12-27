from collections import defaultdict
import bisect

class Solution:
    def countValidSubarrays(self, nums: list[int], x: int) -> int:
        prefix_groups = defaultdict(list)
        prefix_groups[0].append(0)
        
        current_pref = 0
        valid_count = 0
        
        for num in nums:
            current_pref += num
            target_rem = (current_pref - x) % 10
            
            if target_rem in prefix_groups:
                history = prefix_groups[target_rem]
                magnitude = 1
                
                while magnitude <= abs(current_pref) + 10:
                    lower_sum = x * magnitude
                    upper_sum = (x + 1) * magnitude
                    
                    max_target_pref = current_pref - lower_sum
                    min_target_pref = current_pref - upper_sum + 1
                    
                    if min_target_pref <= max_target_pref:
                        left_idx = bisect.bisect_left(history, min_target_pref)
                        right_idx = bisect.bisect_right(history, max_target_pref)
                        valid_count += (right_idx - left_idx)
                    
                    lower_neg_sum = -(x + 1) * magnitude + 1
                    upper_neg_sum = -x * magnitude
                    
                    max_target_neg = current_pref - lower_neg_sum
                    min_target_neg = current_pref - upper_neg_sum
                    
                    if min_target_neg <= max_target_neg:
                        left_idx = bisect.bisect_left(history, min_target_neg)
                        right_idx = bisect.bisect_right(history, max_target_neg)
                        valid_count += (right_idx - left_idx)
                        
                    magnitude *= 10
            
            rem = current_pref % 10
            bisect.insort(prefix_groups[rem], current_pref)
            
        return valid_count
