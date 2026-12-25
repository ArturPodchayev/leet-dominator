class Solution {
    public String reversePrefix(String word, char ch) {
        int i=word.indexOf(ch); //Find index of ch
        if(i==-1) {
            return word; //Return word if not found
        }
        StringBuilder sb = new StringBuilder(word.substring(0,i+1)); //Add from 0 to i into stringbuilder
        sb.reverse(); //Reverese sb
        sb.append(word.substring(i+1)); //add rest of word
        return sb.toString();
    }
}
