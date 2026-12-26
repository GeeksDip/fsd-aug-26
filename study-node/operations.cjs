function sum(a,b){
    console.log(a+b)
}

function subtract(a,b){
    console.log(a-b)
}


//currently sum is only exposed or present in the code operations.js, but our objective is to shift the thing 
//outside the operations to index
// module.exports = {
//     sum,
//     subtract
// }

module.exports = sum;

