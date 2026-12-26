import readline from 'node:readline/promises'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// rl.question('What is your name? ', (answer) => {
//     console.log(`Hello ${answer}`);
//     rl.close();
// })

// rl.question('Enter your name: ', (name ) => {
//     console.log(`Name ${name}`);
//     setTimeout(() => {
//         rl.question('Enter your age: ', (age) => {
//             console.log(`Age ${age}`);

//             rl.close();
//         })
//     }, 1000)
    
// })

async function main(){
    const name = await rl.question('What is your name? ');
    console.log(name)

    const age = await rl.question('What is your age? ');
    console.log(age)
    rl.close();
}
main();

//cli applications are very important -> 
// important ??? 
