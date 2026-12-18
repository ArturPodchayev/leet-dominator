class Solution {
  func minimumCost(_ nums: [Int], _ cost: [Int], _ k: Int, _ h:consuming Int = 0, _ q:consuming [(Int,Int)] = [(0,0)]) -> Int {
    zip(nums.reductions(+), cost.reductions(+))
    .reduce(into: 0) {[total = cost.reduce(0, +)] res, t in
      let (p,s) = t
      h = (h..<q.count-1).first{h in q[h+1].1 - q[h+1].0 * p > q[h].1-q[h].0 * p} ?? q.count-1
      res = q[h].1-q[h].0 * p+p * s+k * total
      q[sequence(first: q.count) { $0 - 1 }.first {[y=res - k * s] i in 
        guard i - h >= 2 else { return true }
        let ((u,v),(w,x)) = (q[i-2], q[i-1])
        return (y-v)*(w-u) > (x-v)*(s-u)}!...] = [(s, res - k * s)]
    }
  }
}
