import (
    "slices"
)

type UnionFind struct {
    root []int
    rank []int
}

func NewUnionFind(size int) *UnionFind {
    var (
        arrRoot = make([]int, size)
        arrRank = make([]int, size)
    )
    for i := 0; i < size; i++ {
        arrRoot[i] = i 
        arrRank[i] = 1
    }
    return &UnionFind{root: arrRoot, rank: arrRank}
}

func (u *UnionFind) Find(x int) int {
    if u.root[x] == x {
        return x
    }
    u.root[x] = u.Find(u.root[x])
    return u.root[x]
}

func (u *UnionFind) Union(x, y int) {
    var (
        rx = u.Find(x)
        ry = u.Find(y)
    )
    if rx != ry {
        if u.rank[rx] > u.rank[ry] {
            u.root[ry] = rx
        } else if u.rank[ry] > u.rank[rx] {
            u.root[rx] = ry
        } else {
            u.root[ry] = rx
            u.rank[rx] += 1
        }
    }
}

func smallestStringWithSwaps(s string, pairs [][]int) string {
    var (
        uf = NewUnionFind(len(s))
        // rootToComponent is a map from root vertex to set vertices for 
        // which the key is the root vertex. Basically, the number of keys 
        // will be equal to the number of connected components and the value
        // will be the number of vertices in that connected component. 
        rootToComponent = make(map[int][]int)
        // result is the byte array to store the answer
        result = make([]byte, len(s))
    )

    // Prepare the disjoint set with vertices as the indices with edges 
    // between the indices that can be swapped. 
    for _, pair := range pairs {
        var (
            source = pair[0]
            destination = pair[1]
        )
        uf.Union(source, destination)
    }

    // Prepare a hash map with key as the root vertex and the value as the list of 
    // indices that belong to the same connected component. 
    for i := 0; i < len(s); i++ {
        var root = uf.Find(i)
        val, ok := rootToComponent[root]; if ok {
            rootToComponent[root] = append(val, i)
        } else {
            rootToComponent[root] = []int{i}
        }
    }

    // Consider:
    // When you collect characters to sort for a component, are you picking 
    // characters at the specific indices in that component or just from the start of the string?
    // Iterate over each connected component and 
    // get the indices in this connected component. 
    for _, indices := range rootToComponent {
        // Sort the characters in this connected component. 
        var characters []byte
        for _, index := range indices {
            characters = append(characters, s[index])
        }
        slices.Sort(characters)

        for index := 0; index < len(indices); index++ {
            result[indices[index]] = characters[index]
        }
    }

    return string(result)
}
