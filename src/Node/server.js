const http = require('http');
const fs = require('fs');
const _ = require('lodash');

const server = http.createServer((req, res) => {
    console.log(`Request for ${req.url} received.`);
    let path;

    if (req.url === '/'){
        path = '/index.html';
        res.statusCode = 200;
    } else if (req.url === '/index') {
        res.statusCode = 302;
        res.setHeader('Location', '/');
        res.end();
    } else if (req.url === '/about') {
        path = '/about.html';
        res.statusCode = 200;
    } else if (req.url === '/join') {
        path = '/join.html';
        res.statusCode = 200;
    } else {
        path = '/notFound.html';
        res.statusCode = 404;
    }

    res.setHeader('Content-Type', 'text/html');
    fs.readFile(`./exampleDir${path}`, (err, data) => {
        if (err) {
            console.log('Error loading index.html');
            res.end();
        } else {
            res.write(data);
            res.end();
        }
    });
});
server.listen(3000, 'localhost', () => {
    console.log("Server is running on port 3000");
    console.log(_.random(1, 100));
});