const http = require('http');
const { route } = require('./router.js');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  route(req, res);
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
