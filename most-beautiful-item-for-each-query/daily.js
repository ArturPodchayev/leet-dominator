/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function(s, k) {
    const map = new Map(); 
    for(const i of s ){
        map.set(i , (map.get(i) || 0)+1) ;
    }
    const sol=[...map].sort((a,b)=>a[1]-b[1]);
    let count= sol.length-k ; 
    let ans=0 ; 
    for(const [key, value] of sol){
        if(count>0){
            ans=value+ans; 
        }else{
            break ; 
        }
        count--; 

    }
    return ans ; 
};
