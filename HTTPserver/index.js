const http = require("http");
const fs = require("fs");

const myServer = http.createServer((req, res) => {
    const log = `${Date.now()}: New request received\n`;
    fs.appendFile("log.txt", log, (err, data) => {
        switch(req.url) {
            case "/":
                res.write("Welcome to the homepage");
                break;
            case "/about":
                res.write("This is the about page");
                break;
            default:
                res.write("Page not found");
        }
    });
    res.end("Hello from the server");   
});

myServer.listen(3000, () => {
    console.log("Server is listening on port 3000");
});

