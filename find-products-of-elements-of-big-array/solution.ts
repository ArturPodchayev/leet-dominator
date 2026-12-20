function subArrayRanges(nums: number[]): number {
    let len:number = nums.length;

    leta(let i=0; i<len; i++){

        let min:number = Infinity; 
        let max:number = -Infinity; 
        for(let j=i; j<len; j++){
            min = Math.min(min, nums[j]);
            max = Math.max(max, nums[j]);

            ans += max - min;
        }
    }

    return ans;
};
