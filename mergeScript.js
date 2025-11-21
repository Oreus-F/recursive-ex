function mergeSort(array, low = 0, high = array.length-1){
    let mid = Math.floor((low + high)/2);

    if(low < high){
        mergeSort(array, low, mid)
        mergeSort(array, mid+1, high);
        mergeArray(low, mid, high, array)
        
    }

    return array
}


function mergeArray(low, mid, high, array){
    let temp = [];
    let left = low;
    let right = mid + 1;

    while(left <= mid && right <= high){
        if(array[left]<= array[right]){
            temp.push(array[left])
            left++
        } else {
            temp.push(array[right]);
            right++
        }
    }

    while(left <= mid){
        temp.push(array[left]);
        left++        
    }

    while(right <= high){
        temp.push(array[right]);
        right++
    }

    for(i = low; i <= high; i++){
        
        array[i] = temp[i - low]
    }

}


console.log(mergeSort([]))
console.log(mergeSort([73])) 
console.log(mergeSort([3, 1, 2, 5, 4])) 
console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])) 
console.log(mergeSort([105, 79, 100, 110]))