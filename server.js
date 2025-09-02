const http = require("http");

const server = http.createServer((req,res) => {
    res.writeHead(200,{"Content -Type":"text/plain"});
    res.end("hello, world! node.js is working")

});
server.listen(3000, () =>{
    console.log("server running at http://localhost:3000/")

});
    

