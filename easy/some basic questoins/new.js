
// Input: s = "the sky is blue"
// Output: "blue is sky the"

// Input: s = "  hello world  "
// Output: "world hello"

// Input: s = "a good   example"
// Output: "example good a"


function returnWrods(s){
    let newarr = s.split(" ").filter((item) => item !== "").reverse()
    console.log(newarr.join(" "))
}
returnWrods("  hello world  ")
returnWrods("the sky is blue")
returnWrods("a good   example")