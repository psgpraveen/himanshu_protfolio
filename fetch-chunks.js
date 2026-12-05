const http = require('https');

const chunks = ['7028010a528d7dd6', 'b5aa99dd5b9e9e68', 'ff1a16fafef87110', 'd2be314c3ece3fbe', '0afa5e999b6c353a', '4dd746abf42e3ae6'];

function fetchChunk(chunk) {
  return new Promise((resolve) => {
    http.get(`https://andrevv.com/_next/static/chunks/${chunk}.js`, (res) => {
      let data = '';
      res.on('data', (c) => data += c);
      res.on('end', () => {
        resolve({ chunk, data });
      });
    }).on('error', () => resolve({ chunk, data: '' }));
  });
}

async function run() {
  for (const chunk of chunks) {
    const { data } = await fetchChunk(chunk);
    console.log(`Chunk ${chunk} size: ${data.length} bytes`);
    if (data.includes('PerspectiveCamera')) {
      console.log(`MATCH: ${chunk} has PerspectiveCamera`);
    }
    if (data.includes('WebGLRenderer')) {
      console.log(`MATCH: ${chunk} has WebGLRenderer`);
    }
    if (data.includes('gl_Position')) {
      console.log(`MATCH: ${chunk} has Shader (gl_Position)`);
    }
    if (data.includes('flower') || data.includes('star') || data.includes('✿') || data.includes('★') || data.includes('☆')) {
      console.log(`MATCH: ${chunk} has flower/star characters`);
    }
  }
}

run();
