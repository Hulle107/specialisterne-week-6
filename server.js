const http = require('http');
const fs = require('fs');
const url = require('url');
const path = require('path');

const HTTP_PORT = process.env.PORT || 3000;
const PUBLIC_FOLDER_PATH = path.join(__dirname, 'public');

const server = http.createServer(async (request, response) => {
    const uri = request.url.replace('/', '') || 'index.html';
    const filepath = path.join(PUBLIC_FOLDER_PATH, uri);
    const requestedContentType = request.headers['content-type'];

    try {
        let data = fs.readFileSync(filepath, 'utf8');

        response.statusCode = 200;
        response.setHeader('Content-Type', requestedContentType || getContentType(filepath));
        response.end(data);
    }
    catch(error) {
        response.statusCode = 404;
        response.end('File not found');
        return;
    }

    console.log(`${request.method} ${request.url} ${response.statusCode}`);
});

server.listen(HTTP_PORT, 'localhost', () => console.log(`Server running at http://localhost:${HTTP_PORT}/\n`));

function getContentType(filepath = '') {
    const extension = `.${filepath.split('.').at(-1)}`;

    switch(extension) {
        // Image types
        case '.gif': return 'image/gif';
        case '.jpeg': return 'image/jpeg';
        case '.jpg': return 'image/jpeg';
        case '.png': return 'image/png';
        case '.tiff': return 'image/tiff';
        case '.ico': return 'image/x-icon';
        case '.svg': return 'image/svg+xml';
        // Text types
        case '.css': return 'text/css';
        case '.csv': return 'text/csv';
        case '.html': return 'text/html';
        case '.js': return 'text/javascript';
        case '.txt': return 'text/plain';
        case '.xml': return 'text/xml';
    }

    return 'text/plain';
}