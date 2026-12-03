public class Solution {
    public int[] SortItems(int n, int m, int[] group, IList<IList<int>> beforeItems) 
    {
        // 0         2         
        // 1         3         0
        // 7         4

        // 2,5       1         1
        // 3, 4, 6   0         0

        var groupIds = new Dictionary<int, int>();
        var groups = new Dictionary<int, HashSet<int>>();
        var maxGroupId = m;
        for(int i = 0; i < n; ++i)
        {
            var groupId = group[i] == -1 ? maxGroupId++ : group[i];
            groupIds.Add(i, groupId);

            groups.TryAdd(groupId, new HashSet<int>());
            groups[groupId].Add(i);
        }

        var incomingElements = new Dictionary<int, HashSet<int>>();
        var outcomingElements = new Dictionary<int, HashSet<int>>();

        var incoming = new Dictionary<int, HashSet<int>>();
        var outcoming = new Dictionary<int, HashSet<int>>();

        for(int i = 0; i < beforeItems.Count; ++i)
        {
            var dependencies = beforeItems[i];
            var start = groupIds[i];

            foreach(var dependency in dependencies)
            {    
                var end = groupIds[dependency];
                
                if(start != end)
                {
                    incoming.TryAdd(end, new HashSet<int>());
                    incoming[end].Add(start);

                    outcoming.TryAdd(start, new HashSet<int>());
                    outcoming[start].Add(end);
                }
                else
                {
                    incomingElements.TryAdd(dependency, new HashSet<int>());
                    incomingElements[dependency].Add(i);

                    outcomingElements.TryAdd(i, new HashSet<int>());
                    outcomingElements[i].Add(dependency);
                }
            }
        }

        var level = new List<int>();
        foreach(var (index, value) in  groups)
        {
            if(!outcoming.ContainsKey(index))
            {
                level.Add(index);
                Console.WriteLine(index);
            }
        }

        var result = new int[n];
        var counter = 0;
        while(level.Count > 0)
        {
            var newLevel = new HashSet<int>();

            foreach(var groupIndex in level)
            {
                var temp = groups[groupIndex];

                foreach(var x in TopologicalSort(incomingElements, outcomingElements, temp))
                {
                    result[counter] = x;
                    ++counter;
                }

                if(incoming.ContainsKey(groupIndex))
                {
                    foreach(var newGroup in incoming[groupIndex])
                    {
                        outcoming[newGroup].Remove(groupIndex);
                        if(outcoming[newGroup].Count == 0)
                        {
                            newLevel.Add(newGroup);
                        }
                    }                    
                }
            }

            level = newLevel.ToList();
        }

        return counter == n ? result : new int[0];
    }

    public List<int> TopologicalSort(Dictionary<int, HashSet<int>> incoming, Dictionary<int, HashSet<int>> outcoming, HashSet<int> elements)
    {
        var level = new List<int>();
        foreach(var index in  elements)
        {
            if(!outcoming.ContainsKey(index))
            {
                level.Add(index);
            }
        }

        var result = new List<int>();
        while(level.Count > 0)
        {
            var newLevel = new HashSet<int>();

            foreach(var element in level)
            {
                result.Add(element);

                if(incoming.ContainsKey(element))
                {
                    foreach(var newElement in incoming[element])
                    {
                        outcoming[newElement].Remove(element);
                        if(outcoming[newElement].Count == 0)
                        {
                            newLevel.Add(newElement);
                        }
                    }                    
                }
            }

            level = newLevel.ToList();
        }

        return elements.Count == result.Count ? result : new List<int>();
    }
}
