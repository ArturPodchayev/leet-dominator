/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function(s, words) {

    let sIdx = 0;

    for (let word of words) {
        if (!s.startsWith(word, sIdx))
            return false;

        sIdx += word.length;

        if (sIdx === s.length)
            return true;
    }

    return false;
};
