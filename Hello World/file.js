const fs = require('fs');
const os = require('os');

// console.log(os.cpus().length)


// Sync....
// fs.writeFileSync('./text.txt', 'Hello Naveed!! How are you?');

// Sync return krta hai ik result jab k Async khuch b result return nhi krta or ik error expect krta hai 

// Async....
// fs.writeFile('./text.txt', 'Hey You There Fucking bitch!!', (err) => {});


//             Reading a File
// const result = fs.readFileSync('./practice.txt', "utf-8");
// console.log(result);

// fs.readFile('./practice.txt',"utf-8", (err,result) => {
//     if(err){
//         console.log("Error",err)
//     }else{
//         console.log(result)
//     }
// })


// fs.appendFileSync('./practice.txt', `${new Date().getDate()}Hey Bitch\n`)
// fs.appendFileSync('./practice.txt',`Hey Bitch\n`)

// fs.cpSync('./text.txt','./copy.txt');
// fs.unlinkSync('./copy.txt')


// For Sync....
// console.log('1')
// const res = fs.readFileSync('./practice.txt',"utf-8")
// console.log(res)
// console.log('2')


// For Async....
// console.log('1')
// fs.readFile('./practice.txt',"utf-8", (err, res) => {console.log(res)})
// console.log('2')

