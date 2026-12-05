class SegmentTree {
    private long[] tree;
    private int size, n;

    public SegmentTree(int n) {
        this.n = n;
        this.size = 4 * n;
        tree = new long[size];
    }

    private void Update(int node, int beg, int end, int i, int value) {
        if (beg == end) {
            if (beg == i) tree[node] += value; // Increment frequency
            return;
        }

        int mid = (beg + end) / 2;
        if (i <= mid) Update(2 * node, beg, mid, i, value);
        else Update(2 * node + 1, mid + 1, end, i, value);

        tree[node] = tree[2 * node] + tree[2 * node + 1];
    }

    public void Update(int i, int value) => Update(1, 0, n - 1, i, value);

    private long Query(int node, int beg, int end, int i, int j) {
        if (end < i || j < beg) return 0; // No overlap
        if (i <= beg && end <= j) return tree[node]; // Full overlap

        int mid = (beg + end) / 2;
        return Query(2 * node, beg, mid, i, j) + Query(2 * node + 1, mid + 1, end, i, j);
    }

    public long Query(int i, int j) => Query(1, 0, n - 1, i, j);
}

class Solution {
    public long NumberOfPairs(int[] nums1, int[] nums2, int diff) {
        int n = nums1.Length;
        int[] transformed = new int[n];

        // Calculate the difference and normalize values
        for (int i = 0; i < n; i++) transformed[i] = nums1[i] - nums2[i];

        int offset = 20000; // Make all values positive
        for (int i = 0; i < n; i++) transformed[i] += offset;

        SegmentTree tree = new SegmentTree(2 * offset + 1);
        long count = 0;

        // Count pairs satisfying the condition
        foreach (var val in transformed) {
            count += tree.Query(0, val + diff); // Count values <= val + diff
            tree.Update(val, 1); // Increment frequency in SegmentTree
        }

        return count;
    }
}
