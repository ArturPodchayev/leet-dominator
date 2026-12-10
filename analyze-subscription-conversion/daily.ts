function arrayChange(nums: number[], operations: number[][]): number[] {
    const d: any | null = {};
    for(let i=0; i<nums.length; i++)
        d[nums[i]] = i;
    
    for(const operation of operations) {
        const [u, v] =  [...operation];
        d[v] = d[u];
        d[u] = null;
    }
    let result: number[] = nums.map(each =>0);
    let k: string;
    let v: any= 0; 
    for([k, v] of Object.entries(d)) {
        if (v != null)
            result[v] = Number(k);
    }   
    return result;
};
