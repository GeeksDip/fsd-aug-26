import fs from 'fs/promises'
import fsCallback from 'fs'
import path from 'path';
const dirname = import.meta.dirname;

//promises based ->
//all the method names are same -> 

// 1. Create a async function
// 2. use await keyword to identify the asynchronous htings 
// 3. handle the synchronous part


async function writeFile(fileName, content){
    try{
        await fs.writeFile(fileName, content);
        console.log('file written succusfully');
        const data = await fs.readFile(fileName, 'utf-8');
        console.log(data)

    }
    catch(err){
        console.log(err);
    }
}


// async function readFile(fileName){
//     try{
//         const data = await fs.readFile(fileName, 'utf-8');
//         console.log(data)
//     }
//     catch(err){
//         console.log(err)
//     }
// }

// writeFile('nj-new.txt', 'hey I am new')
// readFile('nj-new.txt')


// if(!fsCallback.existsSync('random-fold')){
//     fsCallback.mkdirSync('random-fold');
//     console.log('directory created')
// }

// const items = fsCallback.readdirSync(".");

// console.log('project contents');
// items.forEach(element => {
//     console.log(element)
// });

// fsCallback.rmSync('random-fold', {recursive: true})

// console.log('directory deleted')

if(fsCallback.existsSync('random-fold')){
    console.log('coming here')
    const items = fsCallback.readdirSync("random-fold/.");
    console.log(items)
    const firstFile = items[0];
    
    // const filePath = `random-fold/${firstFile}`

    //when we are working with different OS -> 
    //every OS has some different way of handling path
    // \ / typical changes -> 
    //it standardises 

    const filePath = path.join('random-fold', firstFile)
    fs.readFile(filePath, 'utf-8')
        .then((data) => {
            console.log(data)
        })
        .catch((err)=> {
            console.log(err)
        })

        console.log(dirname)
    const currentPath = path.join(dirname, '..', 'demo-folder', 'naman.js')
    const absolutePath = path.resolve('random-fold', '..');
    console.log(absolutePath)
    //it creates a sort of envirnment like our terminal where we use cd , cd .. and we 
    // can navigate
    // console.log(currentPath)
    // console.log(path.dirname(currentPath));
    // console.log(path.basename(currentPath));
    // console.log(path.extname(currentPath));
    // console.log(currentPath.dirname)
    // console.log(currentPath.fileName);

    // console.log(currentPath.extname);

    const pathCheck = path.join('src/files', 'data.txt');
    console.log(pathCheck)
}


import { watch, existsSync } from 'node:fs';
import { join } from 'node:path';
import http from 'http'

watch('random-fold', (eventType, filename) => {
  if (!filename) return;
  const fullPath = join('random-fold', filename);

  if (eventType === 'rename') {
    if (existsSync(fullPath)) {
      console.log(`${filename} was created or renamed into the directory`);
    } else {
      console.log(`${filename} was deleted or moved out`);
    }
  } else if (eventType === 'change') {
    console.log(`${filename} was modified`);
  }
});

const server = http.createServer(()=>{

})

server.listen(5001, () => {
    console.log('server listening at port 5001')
})
