class Solution {
public:
    //Approach : Brute Force — Iterative String Concatenation

    //Time Complexity = O(n + L) =>
    /*
    * n = total characters across all strings in words (M * K).
    * L = s.length().
    * Appending each word to result takes O(n) total time.
    * s == result checks length in O(1) and compares characters O(L) at most once.
    */

    //Space Complexity = O(n) =>
    /*
    * result stores up to n characters in worst case when no prefix matches s.
    * Loop variable (auto word) copies one word at a time, using O(K) temporary space.
    */

    bool isPrefixString(string s, vector<string>& words) {
        
        //1.) Maintain an empty string result
        string result;

        //2.) Loop through each word in words
        for(string& word : words){
            //2.a) Append word to built
            result += word;

            //Compare built with s. If equal, return true
            if(s == result){
                return true;
            }
        }

        //3.) Return false if loop finishes without match
        return false;
    }
};
