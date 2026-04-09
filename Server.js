const http= require('http');

http.creatServer((req, res)=> {
 res.writeHead(200, {'Content-Type': 'text/plain'});
 res.end('olá mundo/n');
}).listen(300);

console.log('Servidor rodado em hhtp://localhosts:300/');
