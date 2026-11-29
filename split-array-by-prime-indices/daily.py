class Solution:
    def friendRequests(self, n: int,
        restrictions: list[list[int]],
        requests: list[list[int]]
    ) -> list[bool]:
        enemies = [set() for i in range(n)]
        for a, b in restrictions:
            enemies[a].add(b)
            enemies[b].add(a)
        
        parents = list(range(n))
        def get_repr(elem):
            path = []
            p = parents[elem]
            while p != elem:
                path.append(elem)
                p, elem = parents[p], p
            for x in path:
                parents[x] = elem
            return elem
        
        def join(a, b):
            a = get_repr(a)
            b = get_repr(b)
            if a == b:
                return True
            if b in enemies[a]:
                return False
            
            if len(enemies[a]) < len(enemies[b]):
                a, b = b, a
            parents[b] = a
            for x in enemies[b]:
                enemies[x].remove(b)
                enemies[x].add(a)
            enemies[a].update(enemies[b])
            return True        
        return [join(a, b) for a, b in requests]
