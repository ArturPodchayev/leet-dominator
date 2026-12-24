function sumOfMultiples(n: number): number {
     let div = [];
    for (let i = 1; i <= n; i++) {
      if (i % 3 === 0 || i % 5 === 0 || i % 7 === 0) {
        div.push(i);
      }
    }
    return div.reduce((acc, curr) => acc + curr, 0);
};
