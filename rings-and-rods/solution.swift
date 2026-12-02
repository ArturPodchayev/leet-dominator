class Solution {
  func countPoints(_ rings: String) -> Int {
    rings.chunks(ofCount:2).reduce(into: [0,0,0]) { bits, chunk in
      let index = Array("RGB").firstIndex(of:chunk.first!)!
      let bit = chunk.last!.wholeNumberValue!
      bits[index] |= 1 << bit
    }
    .reduce(~0, &)
    .nonzeroBitCount
  }
}
