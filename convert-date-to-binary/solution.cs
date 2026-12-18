public class Solution {
    public string ConvertDateToBinary(string date)
 {
 date = date.Remove(4, 1);
 date = date.Remove(6, 1);
 string result = "";
 result += Convert.ToString(int.Parse(date.Substring(0, 4)), 2) + "-";
 result += Convert.ToString(int.Parse(date.Substring(4, 2)), 2) + "-";
 result += Convert.ToString(int.Parse(date.Substring(6, 2)), 2) + "";
 return result;

 }
} 
