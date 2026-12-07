func minimumBuckets(street string) (result int) {
    n := len(street)
    if n == 1 {
        if street[0] == 'H' {
            return -1
        }
        return 0 
    } 
   
    // check prefix 
    if street[0] == 'H' && street[1] == 'H' {
       return -1
    }
   
    // check suffix 
    if street[n-1] == 'H' && street[n-2] == 'H' {
       return -1
    }
  
    // check three in a row
    for i := 2; i < n; i++ {
        if street[i] == 'H' && street[i-1] == 'H' && street[i-2] == 'H' {
            return -1
        }
    }
  
    // the rest
    for i := 0; i < n; {
        if street[i] == '.' {
            i++
            continue
        }
        
        if i == n-1 {
            result++
            break
        }
   
        // HH.X -> BHHB.X -> no matter what X is -> i += 4
        if street[i+1] == 'H' {
            result += 2
            i += 4
        } else { // H.X -> HBX -> no matter what X is -> i += 3
            result += 1
            i += 3    
        } 
    }
    
    return
}
