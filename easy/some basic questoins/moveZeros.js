// Input: nums = [0,1,0,3,12]
// Output: [1,3,12,0,0]

var moveZeroes = function(nums) {
    let positionIndex = 0;
    for(let i = 0 ; i < nums.length  ; i++){
        if(nums[i]!==0){
            nums[positionIndex] = nums[i];
            positionIndex++;
        }
    }
    for(let i = positionIndex  ; i < nums.length ; i++ ){
        nums[i] = 0
    }
    console.log(nums)
};

moveZeroes([0,1,0,3,12])