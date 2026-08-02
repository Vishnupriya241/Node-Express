const os = require('os');
const fs = require('fs');
const path = require('path');

fs.mkdir('exampleDir', { recursive: true }, (err) => {
  if (err) {
    console.error(`Error creating directory: ${err.message}`);
    return;
  }
  console.log('Directory created successfully.');
});
