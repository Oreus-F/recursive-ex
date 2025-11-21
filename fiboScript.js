function fibs(n){
    let result = [];

    for(let x=0; x < n; x++){
        x < 2 ? result.push(x) : result.push((result[x - 1] + result[x - 2]))
    }

    return result
}


function fibRec(n){
    console.log('This was printed recursively')
    if(n === 1) return [0]
    if(n === 2) return [0, 1]
    const arr = fibRec(n - 1)
    const result = arr[arr.length -1] + arr[arr.length - 2];
    return arr.concat(result) 
}

console.log(fibs(8));
console.log(fibRec(8))