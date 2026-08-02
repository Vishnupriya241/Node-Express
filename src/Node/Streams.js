const os = require('os');
const fs = require('fs');
const path = require('path');

filePath = path.join('./exampleDir', 'example.txt');

// Create a writable stream
const writableStream = fs.createWriteStream(filePath);

// Write data to the stream
writableStream.write('Hello, this is a writable stream example.\n');
writableStream.write('Writing data to a file using streams in Node.js.\n');

// Close the stream
writableStream.end(() => {
  console.log(`Data has been written to ${filePath}`);
});

// Create a readable stream
const readableStream = fs.createReadStream(filePath, { encoding: 'utf8' });
const writeableStream2 = fs.createWriteStream(path.join('./exampleDir', 'outputCopy.txt'));

// Read data from the stream
readableStream.on('data', (chunk) => {
  console.log(`Received chunk: ${chunk}`);
});

// Handle end of stream
readableStream.on('end', () => {
  console.log('Finished reading the file.');
});

readableStream.pipe(writeableStream2);

// Handle errors
readableStream.on('error', (err) => {
  console.error(`Error reading the file: ${err.message}`);
}); 