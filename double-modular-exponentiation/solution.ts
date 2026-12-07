function getGoodIndices(variables: number[][], target: number): number[] {
    let ans=[];
    for(let i=0;i<variables.length;i++){
        let p1=variables[i];
        let p2=pow(p1[0],p1[1],10);
         if(p1[3]==0){
            continue;
        }
        let p3=pow(p2,p1[2],p1[3])
        
        if(p3==target){
            ans.push(i);
        }
        
    }
    return ans;
};


function pow(a,b,c){
    let ans=1;
    for(let i=0;i<b;i++){
        ans=(ans*a)%c
    }
    return ans
}
