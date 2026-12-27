// Array.prototype.naman = 'NJ';
// const arr = [1,2,3];
// console.log(arr)

// const arr2 = ['a', 'b', 'c'];
// console.log(arr2)


// Object.prototype.test = 'hawww'; //comman area me
// const obj1 = {};
// console.log(obj1)


// //derived from an object
// class Naman {
//     constructor(){
//         this.name = 'naman'
//     }
// }
// Naman.prototype.awesome = 'yes'

// const n1 = new Naman();
// console.log(n1)

// class Naman2 extends Array{
//     constructor(){
//         super();
//         this.doSomething = function(){
//             console.log('leave it up to me')
//         }
//     }
// }
// const n2Derived = new Naman2();
// console.log(n2Derived)


Array.prototype.sam = 'samay';

const ar1 = new Array();
ar1.sam = 'some';

Object.prototype.sam = 'sanju'


console.log(ar1.sam); //value?? and why???

// some -> why ?? 
// because in the prototype chaining the first occurance is checked for the most recent existence 
//which is for the array's own property thats why the answer is some