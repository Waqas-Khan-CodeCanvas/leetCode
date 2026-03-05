// Input: s = "abc", t = "ahbgdc"
// Output: true


// var isSubsequence = function(s, t) {
//     let subSequence = "";
//     for (let i = 0; i < s.length; i++) {
//         for(let j = 0 ; j < t.length ; j++){
//             if(s[i]=== t[j]){
//                 subSequence+=t[j];
//             }
//         }
//     }
//     return s=== subSequence;
// };

// Input: s = "abc", t = "ahbgdc"
// Output: true

var isSubsequence = function(s, t) {
    let i = 0; // pointer for s
    let j = 0; // pointer for t

    while (i < s.length && j < t.length) {
        if (s[i] === t[j]) {
            i++;
        }
        j++;
    }

    return i === s.length;
};

isSubsequence(s = "abc", t = "ahbgdc")
isSubsequence( s = "axc", t = "ahbgdc")