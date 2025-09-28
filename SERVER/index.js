const http = require('http');
const fs = require('fs');

// const myServer = http.createServer((req, res) => {
//     console.log("Request Rec....");
//     res.end("Hello From Naveed")
// })


// const myServer = http.createServer((req, res) => {
//     const log = `${Date.now()}: Request Rec....\n`;
//     fs.appendFile('log.txt',log, (err, data) => {
//         res.end("Hello Bitch...")
//     })
// })


const myServer = http.createServer((req,res) => {
    const log = `${Date.now()}: ${req.url}  'Req Rec.....\n'`;
    fs.appendFile('logi.txt', log, (err, data) => {
        switch(req.url){
            case '/':
                res.end("Hello this is Homepage")
                break;
            case '/about':
                res.end("My name is Naveed")
                break;
            default :
                res.end("Error 404")
                break;
        }
    })
    
})
myServer.listen(8000, () => console.log("Server is running on port 8000"))