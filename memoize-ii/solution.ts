type Fn = (...params: any) => any

function memoize(fn: Fn): Fn {
    const root = new Map<any, any>();
    const result = 'RESULT';

    return function(...args) {
        let node = root;
        for (let arg of args) {
            if (!node.has(arg)) node.set(arg, new Map());
            node = node.get(arg);
        }
        if (node.has(result)) return node.get(result);
        node.set(result, fn(...args));
        return node.get(result);
    }
}


/** 
 * let callCount = 0;
 * const memoizedFn = memoize(function (a, b) {
 *	 callCount += 1;
 *   return a + b;
 * })
 * memoizedFn(2, 3) // 5
 * memoizedFn(2, 3) // 5
 * console.log(callCount) // 1 
 */
