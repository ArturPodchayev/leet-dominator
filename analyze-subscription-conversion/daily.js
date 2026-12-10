arrayChange=(n,o,b=n.reduce((a,v,i)=>(a[v]=i,a),{}))=>(o.map(([x,y])=>(n[b[x]]=y,b[y]=b[x])),n)
