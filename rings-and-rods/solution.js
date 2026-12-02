/**
 * @param {string} rings
 * @return {number}
 */
var countPoints = function(rings) {let count=0;
    for(let i=0;i<=9;i++)
    {let checkb,checkr,checkg;checkb=checkr=checkg=0;
        for(let j=1;j<rings.length;j++)
        {
            if(rings[j]==i.toString() && rings[j-1]=='B'){checkb++;}
            else if(rings[j]==i.toString() && rings[j-1]=='G'){checkg++;}
            else if(rings[j]==i.toString() && rings[j-1]=='R'){checkr++;}
          
        }
        if(checkr!=0 && checkg!=0 && checkb!=0){count++}
    }
  return count  
};
