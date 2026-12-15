const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const demo = path.resolve(__dirname, '../dist/demo');
const root = fs.existsSync(path.join(demo, 'browser/index.html')) ? path.join(demo, 'browser') : demo;
const mime = {'.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.woff2': 'font/woff2'};
fs.accessSync(path.join(root, 'index.html'));
http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const file = path.resolve(root, '.' + (url.pathname === '/' ? '/index.html' : url.pathname));
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404).end();
    return;
  }
  res.setHeader('Content-Type', mime[path.extname(file)] || 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
}).listen(Number(process.argv[2]), '127.0.0.1');
