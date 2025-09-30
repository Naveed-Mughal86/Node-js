const http = require('http');
const fs = require('fs');
const url = require('url');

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
    if(req.url === '/favicon.ico') return res.end;
    const log = `${Date.now()}: ${req.method} ${req.url}  'Req Rec.....\n'`;
    const myUrl = url.parse(req.url, true);
    console.log(myUrl)
    fs.appendFile('logi.txt', log, (err, data) => {
        switch(myUrl.pathname){
            case '/':
                res.end("Hello this is Homepage")
                break;
            case '/about':
                const username = myUrl.query.myname;
                res.end(`Hi, ${username}`)
                break;
            case '/search':
                const search = myUrl.query.search_query;
                res.end(`Here are your results for ${search}`)
            default :
                res.end("Error 500")
                break;
        }
    })
    
})
myServer.listen(8000, () => console.log("Server is running on port 8000"))