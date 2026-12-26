import readline from 'node:readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// rl.question('What is your name? ', (answer) => {
//     console.log(`Hello ${answer}`);
//     rl.close();
// })

rl.question('Enter your name: ', (name ) => {
    console.log(`Name ${name}`);
    setTimeout(() => {
        rl.question('Enter your age: ', (age) => {
            console.log(`Age ${age}`);

            rl.close();
        })
    }, 1000)
    
})