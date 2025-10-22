const http = require('http');

const htmlContent = `
<!DOCTYPE html>
<html>
    <head>
        <title>Min Simple Server</title>
    </head>
    <body>
        <h1>Simple Server</h1>
        <p>Dette er /index.html</p>
    </body>
</html>
`;

const server = http.createServer((request, response) => {
    if (request.method === 'GET' && request.url === '/index.html') {
        response.setHeader('Content-Type', 'text/html');
        response.setHeader('Content-Length', Buffer.byteLength(htmlContent));
        response.statusCode = 200;
        response.end(htmlContent);
    } else {
        response.setHeader('Content-Type', 'text/plain');
        response.statusCode = 404;
        response.end('404 Not Found');
    }

    console.log(`${request.method} ${request.url} ${response.statusCode}`);
});

server.listen(3000, 'localhost', () => console.log(`Server running at http://localhost:3000/\n`));