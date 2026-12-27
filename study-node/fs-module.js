//fs -> file system -> 
// to edit files, create files, delete files, modify files, 
//read files 

import fs from 'fs'



//if file is not present -> create it and write
//if file is already present then overwrite it 

//promises???
//fetch -> promise return -?> then only we are able to utilsie promsie
//callbacks???
//both codes are asynchrnous ->
fs.writeFile('nj-new.txt', 'hey I am new ', (err) => {
    if(err){
        console.log(err)
        process.exit(0)
    }
    console.log('data written successfully')

    fs.readFile('nj-new.txt', 'utf-8', (err, data) => {
        if(err){
            console.log(err)
            console.log('ohh shucks, could not read')
        }
        else{
            console.log(data) //output??
        }
    })
})

//but we shhould never be using this
// fs.writeFileSync

//we were confused which one would execute first

fs.appendFile('nj.txt', 'hello hello hello', (err) => {

});

// fs.appendFile
// fs.rmdir
// fs.rm


//can you find any mistake in the above. code??

//JS -> pass on to fs module -> 
//JS -> pass on to fs module ->
//now aiting for response 
//sometimes 1st response comes first sometimes second.
//this cannot be deterministeic 