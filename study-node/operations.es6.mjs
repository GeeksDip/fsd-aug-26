export function sum(a,b){
    console.log(a+b)
}

export function subtract(a,b){
    console.log(a-b)
}

export default function random(){
    console.log(Math.random())
}

//currently sum is only exposed or present in the code operations.js, but our objective is to shift the thing 
//outside the operations to index
// module.exports = {
//     sum,
//     subtract
// }

// module.exports = sum;

// export {
//     sum, subtract
// }