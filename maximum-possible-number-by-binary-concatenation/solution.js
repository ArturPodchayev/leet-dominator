const permute = (arr) =>{
  if ( arr.length <=1 ) return [arr];
  const p = [];
  for(let i = 0;i<arr.length;i++){
    const re = arr.slice(0,i).concat(arr.slice(i+1));
    permute(re).forEach((perm) => p.push([arr[i],...perm]));
  }
  return p;
}

function BinarySum(a){
  let n = "";
  for(i of a){
    n += i.toString(2);
  }
  return Number.parseInt(n,2);
}

var maxGoodNumber = function(nums) {
    let arr = permute(nums);
    let max = 0;
    for(i of arr){
        max = Math.max(max,BinarySum(i))
    }
    return max;
};
