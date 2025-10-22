const net = require('net');

const endpoint = '/index.html';
const options = {
    host: 'localhost',
    port: 3000
};

// Opret TCP forbindelse
const client = net.createConnection(options, () => {
    console.log(`CONNECTION_ESTABLISHED: ${ options.host }`);

    // Send HTTP GET-forespørgsel
    client.write(`GET ${ endpoint } HTTP/1.1\r\n`);
    client.write(`Host: localhost\r\n`);
    client.write(`Connection: close\r\n`);
    client.write(`\r\n`);
});

// Når der modtages data
client.on('data', (data) => {
    console.log(`PRINT_RESULT: ${ endpoint }`);
    console.log();
    console.log(data.toString());
    console.log();
});

// Når forbindelsen lukkes
client.on('end', () => {
    console.log(`CONNECTION_CLOSED: ${ options.host }`);
});

// Håndter fejl
client.on('error', (err) => {
    console.error(`ERROR: Couldn't establish a connection`);
});