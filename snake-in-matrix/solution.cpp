class Solution {
public:
    int finalPositionOfSnake(int n, vector<string>& commands) {
        int i=0;
        int j=0;
        int k=0;
        while(k<commands.size()){
            if(commands[k]=="UP") i--;
            else if(commands[k]=="DOWN") i++;
            else if(commands[k]=="LEFT") j--;
            else j++;

            k++;
        }
        return (i*n)+j;
    }
};
