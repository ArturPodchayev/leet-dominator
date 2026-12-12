function numSplits(s: string): number {
  let goodSplitCount = 0
  
  let leftUniqueCount = 0;
  let leftUniqueTracker = new Map()
  
  let rightUniqueCount = 0;
  let rightUniqueTracker = new Map()
  
  // add to rightTracker
  for (const char of s) {
    if (!rightUniqueTracker.has(char)) {
      rightUniqueTracker.set(char, 1)
      rightUniqueCount++
    } else {
      rightUniqueTracker.set(char, rightUniqueTracker.get(char) + 1)
    }
  }
  
  // iterate from left to right, moving chars from right map to left map
  for (const char of s) {
    // add to left
    if (!leftUniqueTracker.has(char)) {
      leftUniqueTracker.set(char, 1)
      leftUniqueCount++
    } else {
      leftUniqueTracker.set(char, leftUniqueTracker.get(char) + 1)
    }
    
    // subtract from right
    rightUniqueTracker.set(char, rightUniqueTracker.get(char) - 1);
    if (rightUniqueTracker.get(char) === 0) rightUniqueCount--
    
    // compare unique counts
    if (leftUniqueCount === rightUniqueCount) {
      goodSplitCount++
    }
  }
  
  
  return goodSplitCount
};
