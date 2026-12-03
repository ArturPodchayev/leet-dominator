func sortItems(n int, m int, group []int, beforeItems [][]int) []int {
    for i := 0; i < len(group); i++ {
        if group[i] == -1 {
            group[i] = m
            m++
        }
    }      

    gc := make([]int, m)
    for i := 0; i < len(group); i++ {
        gc[group[i]]++
    }

    d1 := make([]int, m) // group indegree
    d2 := make([]int, n) // item indegree

    g1 := make([]map[int]struct{}, m)
    g2 := make([]map[int]struct{}, n)
    for i := range g1 {
        g1[i] = map[int]struct{}{}
    }
    for i := range g2 {
        g2[i] = map[int]struct{}{}
    }

    for i := 0; i < len(beforeItems); i++ {
        for j := 0; j < len(beforeItems[i]); j++ {
            d2[i]++
            g2[beforeItems[i][j]][i] = struct{}{}
            gi := group[i]
            gj := group[beforeItems[i][j]]
            if  _, ok := g1[gj][gi]; !ok && gi != gj {
                d1[gi]++
                g1[gj][gi] = struct{}{}
            }
        }
    }

    var q []int
    for i, count := range d1 {
        if count == 0 {
            q = append(q, i)
        }
    }
    count := 0
    pos := make([]int, m)
    for len(q) != 0 {
        node := q[0]
        q = q[1:]
        pos[node] = count
        count += gc[node]
        for j, _ := range g1[node] {
            d1[j]--
            if d1[j] == 0 {
                q = append(q, j)
            }
        }
    }
    if count != n {
        return nil
    }
    q = []int{}
    for i, count := range d2 {
        if count == 0 {
            q = append(q, i)
        }
    }
    count = 0 
    var res = make([]int, n)
    for len(q) != 0 {
        node := q[0]
        q = q[1:]
        g := group[node]
        res[pos[g]] = node
        pos[g]++
        count++
        for j, _ := range g2[node] {
            d2[j]--
            if d2[j] == 0 {
                q = append(q, j)
            }
        }
    }
    if count != n {
        return nil
    }
    return res
}
