class Solution {
    public int countPoints(String rings) {
        HashMap<Character,StringBuilder> map = new HashMap<>();
  for(int i=1;i<rings.length();i+=2)
    {

map.put(rings.charAt(i),map.getOrDefault(rings.charAt(i),new StringBuilder()).append(rings.charAt(i-1)));
}
System.out.println(map);
int ans=0;
for(StringBuilder sr:map.values())
{
if(sr.indexOf("R")!=-1 && sr.indexOf("G")!=-1 && sr.indexOf("B")!=-1)
{
ans++;
}
}
return ans;
    }
}
