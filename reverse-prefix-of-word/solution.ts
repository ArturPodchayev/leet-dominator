function reversePrefix(word: string, ch: string): string 
{
    const index = word.indexOf(ch);
    const prefixWord = word.slice(0,index+1).split("").reverse().join("");
    return prefixWord+word.slice(index+1,word.length)  ; 
};
