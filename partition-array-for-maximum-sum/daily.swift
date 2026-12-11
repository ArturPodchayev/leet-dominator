class Solution {
  func canMakeSubsequence(_ s: String, _ t: String) -> Bool {
    (try? s.utf8.reduce((0,0)) {[t=Array(t.utf8),n=t.count] r, c in (try (t[r.0..<r.1].firstIndex{$0==c} ?? (r.1<n ? r.1:{throw CancellationError()}()))+1,(t[r.1...].firstIndex{$0==c} ?? n-1)+1)}) != nil
  }
}
