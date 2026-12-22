function itemsCleanup (items: number[][]) {
    items.sort((a,b)=>{return a[0]-b[0]})
    var maxBeauty = 0
    var results: number[][] = []
    items.forEach(item => {
        if (item[1] > maxBeauty) {
            results.push(item)
            maxBeauty = item[1]
        }
    })
    results.sort((a,b)=>{return b[1]-a[1]})
    console.log(results)
    return results
}

function maximumBeauty(items: number[][], queries: number[]): number[] {
    var beautyResults : number[] = []
    var itemsClean = itemsCleanup(items)
    
    queries.forEach(queryPrice=>{
        var max = 0
        for (var item of itemsClean) {
           if (item[0] <= queryPrice) {
            max = item[1]
            break
           }
        }
        beautyResults.push(max)
    })

    return beautyResults
};
