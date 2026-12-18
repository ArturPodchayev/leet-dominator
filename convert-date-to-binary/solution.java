class Solution {
    public String convertDateToBinary(String date) {
        int m = date.length();
        char[] arr = date.toCharArray(), res = new char[30];

        int a = ((arr[0] - '0') * 1000) + ((arr[1] - '0') * 100) + ((arr[2] - '0') * 10) + (arr[3] - '0');

        int b = ((arr[5] - '0') * 10) + (arr[6] - '0');
        
        int c = ((arr[8] - '0') * 10) + (arr[9] - '0');

        int right = 29;

        right = fixInResArray(res, c, right);

        res[right--] = '-';

        right = fixInResArray(res, b, right);

        res[right--] = '-';

        right = fixInResArray(res, a, right);

        return new String(res, ++right, 30 - right);
    } 

    public static int fixInResArray(char[] res, int x, int right) {

        while (x > 0) {
            res[right--] = x % 2 == 1 ? '1' : '0';
            x >>= 1;
        } 

        return right;
    }
} 
