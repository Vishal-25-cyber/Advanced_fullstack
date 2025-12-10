const http = require('http');

const server=http.createServer((req,res)=>
{
    res.writeHead(200, {"content-type": "text/plain"});

    if(req.url === "/"){
        res.end("Welcome to my node js server!");
    }
    else if(req.url ==="/about"){
        res.end("Welcome to my about page");
    }
    else{
        res.statusCode=404;
        res.end("Page not found");
    }
});

server.listen(3001, ()=>
{
    console.log("Server is create successfully");
})