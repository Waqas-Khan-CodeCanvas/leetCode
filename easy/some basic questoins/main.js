
// Explanation:
// The vowels in s are ['I', 'e', 'e', 'A']. On reversing the vowels, s becomes "AceCreIm".
// Example 2:
// Input: s = "leetcode"
// Output: "leotcede"

// Input: s = "IceCreAm"
// Output: "AceCreIm"
var reverseVowels = function(s) {
    let arr = s.split("");
    let left  = 0;
    let right = arr.length  - 1
    let itemsToSwap = []
    console.log(arr.join(", "))
    let count = 0
    while(count < arr.length){
        if("aeiou".includes(arr[left].toLowerCase())){
            itemsToSwap.push(arr[left])
        } 
        if("aeiou".includes(arr[right].toLowerCase())){
            console.log(`right : ${arr[right]}`)
            itemsToSwap.push(arr[right])
            left++
        }
        if(itemsToSwap[0] && itemsToSwap[1]){
            [arr[left] , arr[right]] = [arr[right] , arr[left]];
            itemsToSwap.pop()
            itemsToSwap.pop()
            right--
        }
        count++;
    }
    console.log(arr.join(", "))
    
};

reverseVowels("IceCreAm");