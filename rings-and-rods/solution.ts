function countPoints(rings: string): number {
   const rods = new Array(10).fill(0);

   for (let i = 0; i < rings.length; i += 2) {
    const colorBit = rings[i] === 'B' ? 1 : rings[i] === 'R' ? 2 : 4;  
    const rod = rings[i+1];
    rods[rod] |= colorBit;
   }

   let count = 0;

   for (let i = 0; i < rods.length; i++) {
    if (rods[i] === 7) count++;
   }

   return count;
};
