const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(`Response from ${process.env.SERVER_NAME}`);
});

server.listen(5000, "0.0.0.0", () => {
    console.log("Server running on port 5000");
});