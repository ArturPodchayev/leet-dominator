const reConstructureMappings = (mappings) =>{
    const retObj = {}
    for(let i = 0; i < mappings.length; i++){
        const old = mappings[i][0]
        const neww = mappings[i][1]
        if(retObj[old]){
            retObj[old].push(neww)
        }else{
            retObj[old] = [old,neww]
        }
    }
    return retObj;
}

/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 */
var matchReplacement = function(s, sub, mappings) {
    const sArray = s.split('')
    const subArray = sub.split('')
    const updatedMappings = reConstructureMappings(mappings)
    console.log(updatedMappings)
    // get all possible first character of the sub string
    const allPossibleFirstCharOfSub = updatedMappings[subArray[0]] ? [...updatedMappings[subArray[0]]] : [subArray[0]]
    for(let j = 0; j < allPossibleFirstCharOfSub.length; j+=1){
        firstChar = allPossibleFirstCharOfSub[j]
        // find all occurance of this char using a while loop
        let breakWhen = false
        let lastFoundIndex = -1
        while(!breakWhen){
            lastFoundIndex = sArray.indexOf(firstChar, lastFoundIndex+1)
            if(lastFoundIndex == -1){
                break
            } 
            let found = true
            // if found first char, we can continue to check if it's possible to convert the rest of the sub string
            for(let curSubArrayIdx = 1; curSubArrayIdx < subArray.length; curSubArrayIdx += 1){
                const charInOriginalString = sArray[lastFoundIndex+curSubArrayIdx]
                if(charInOriginalString === subArray[curSubArrayIdx]){
                    continue
                }
                // if the char in sub cannot be replaced to be the char in the original string, break
                if(!updatedMappings[subArray[curSubArrayIdx]] || !updatedMappings[subArray[curSubArrayIdx]].includes(charInOriginalString) ){
                    found = false
                    break;
                }
            }
            if(found){
                return true
            }
        }
    }

    return false

};
