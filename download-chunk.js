const http = require('https');
const fs = require('fs');

http.get('https://andrevv.com/_next/static/chunks/7028010a528d7dd6.js', (res) => {
  const file = fs.createWriteStream('chunk-7028.js');
  res.pipe(file);
  file.on('finish', () => {
    file.close();
    console.log('Downloaded chunk-7028.js');
  });
});
