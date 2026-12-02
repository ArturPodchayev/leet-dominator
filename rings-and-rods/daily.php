func smallestStringWithSwaps(s string, pairs [][]int) string {
    if len(pairs) == 0 {
        return s
    }
    chars := strings.Split(s, "")
    uf := NewUnionFind(len(s))
    
    for _, pair := range pairs {
        uf.connect(pair[0], pair[1])
    }
    if uf.count == 1 {
        sort.Strings(chars)
        return strings.Join(chars, "")
    }

    rootToChars := make(map[int][]string, uf.count) 
    rootToIndex := make(map[int][]int, uf.count)
    for node, _ := range uf.vals {
        root := uf.find(node)
        rootToChars[root] = append(rootToChars[root], chars[node])
        rootToIndex[root] = append(rootToIndex[root], node)
    }

    var out = make([]string, len(s))
    for root, charlist := range rootToChars {
        sort.Strings(charlist)
        for i, index := range rootToIndex[root] {
            out[index] = charlist[i]
        }
    }
    return strings.Join(out, "")
}

type UnionFind struct {
    vals []int
    size []int
    count int
}

func NewUnionFind(n int) *UnionFind {
    uf := UnionFind{}
    for i:= 0; i < n ; i= i+1 {
        uf.vals = append(uf.vals, i)
        uf.size = append(uf.size, 1)
    }
    uf.count = 1
    return &uf
}

func (this *UnionFind) find(x int) int {
    if this.vals[x] != x {
        this.vals[x] = this.find(this.vals[x])
    }
    return this.vals[x]
}

func (this *UnionFind) isConnected(x,y int) bool {
    if this.find(x) == this.find(y) {
        return true
    }
    return false
}

func (this *UnionFind) connect(x,y int) {
    if this.isConnected(x,y) {
        return
    }
    rootX := this.find(x)
    rootY := this.find(y)
    if this.size[rootX] > this.size[rootY] {
        this.vals[rootY] = rootX
        this.size[rootX] += this.size[rootY]
    } else {
        this.vals[rootX] = rootY
        this.size[rootY] += this.size[rootX]
    }
    this.count -= 1 
}
