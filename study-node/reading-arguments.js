// console.log(process.version);
// console.log(process.argv) 
//the first 2 variables are inserted by defualt by node
// from the third argument our user varaibles start

//cli applications -> command line -> projects build -> 
//user arguments -> 

// const userVariables = process.argv.slice(2);
// console.log(userVariables);

//cli application -> 
//tells sum 

//modify the program such that we are able to handle certain errors
// node reading-arguments.js a 600  -> sum is not possible -> 

// const userVariables = process.argv.slice(2);

// const num1 = Number(userVariables[0]);
// const num2 = Number(userVariables[1]);

// const sum = num1 + num2;
// console.log(sum)


// const userVariable = process.argv.slice(2);

// const firstNumber = Number(userVariable[0]);
// const secondNumber = Number(userVariable[1]);


// console.log(firstNumber);
// if (firstNumber !== firstNumber  || secondNumber !== secondNumber) {
//     console.log("Sum is not possible");

// } else {
//     const sum = firstNumber + secondNumber;
//     console.log(sum);
// }

// const variables = process.argv.slice(2);
// if(variables.length!==2){
//     console.log("please provide the two number");
// }
// const num1 = Number(variables[0]);
// const num2 = Number(variables[1]);

// if(!Number.isFinite(num1) || !Number.isFinite(num2)){

//     console.log("invalid input, enter again");
//     process.exit(0); //1 and 0
// }
// else{
//     const sum = num1 + num2;
//     console.log(sum);
// }


//variables | flags 
// we want the variables to be put in a certain specific manner 

//but in reality that does not happen -> 
// introduce variabls -> 


// const userVariable = process.argv.slice(2);
// const nameIndex = userVariable.indexOf('--name'); //???
// const ageIndex = userVariable.indexOf('--age');

// const name = userVariable[nameIndex + 1];
// const age = userVariable[ageIndex + 1];

// console.log(name);
// console.log(age)


//calculator -> 
//sum and difference 

//variables use -> 

const userVariable = process.argv.slice(2);
console.log(userVariable)
const operationIndex = userVariable.indexOf('--operation'); //
const operationType = userVariable[operationIndex + 1];

const numbersIndex = userVariable.indexOf('--numbers'); //
const number1 = Number(userVariable[numbersIndex + 1]);
const number2 = Number(userVariable[numbersIndex + 2]);

console.log(Number.isFinite(number1))
console.log(Number.isFinite(number2))
if(!Number.isFinite(number1) || !Number.isFinite(number2)){
    console.log('errror')
    process.exit(0)
}

console.log(operationType)
if(operationType === 'sum'){
    
    console.log(number1 + number2)
}
else if (operationType === 'subtract'){
    console.log(number1 - number2);
}

//8 minutes -> 8:18 -> start -> 