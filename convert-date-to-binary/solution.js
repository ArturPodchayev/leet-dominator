/**
 * @param {string} date
 * @return {string}
 */
var convertDateToBinary = function(date) {
    return  parseInt(date.slice(0,4)).toString(2) +'-'+  
    parseInt(date.slice(5,7)).toString(2) +'-' + 
    parseInt(date.slice(8,10)).toString(2);
};
