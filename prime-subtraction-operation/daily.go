func matchReplacement(s string, sub string, mappings [][]byte) bool {
    nestedmapper := map[byte]map[byte]bool{}
    

    for _, v := range mappings {
        if _, ok := nestedmapper[v[0]]; !ok {
            nestedmapper[v[0]] = map[byte]bool{}
        }
        nestedmapper[v[0]][v[1]] = true
    }
    
    for i := 0; i <= len(s)-len(sub); i++ {
        match := true

        for j := 0; j < len(sub); j++ {
            sc := s[i+j]  
            subc := sub[j] 

            if sc != subc && (!nestedmapper[subc][sc]) {
                match = false
                break
            }
        }

        if match {
            return true
        }
    }

    return false
}
