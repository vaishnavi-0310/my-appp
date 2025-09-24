const http = require('http');
const options = { hostname: 'localhost', port: process.env.PORT || 3000, path: '/', method: 'GET' };

const req = http.request(options, res => {
  if (res.statusCode === 200) {
    console.log("Test passed!");
    process.exit(0);
  } else {
    console.log("Test failed!");
    process.exit(1);
  }
});
req.on('error', () => process.exit(1));
req.end();

