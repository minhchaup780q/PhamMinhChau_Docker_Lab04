const http = require('http');

// Tạo một server web
const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello, Docker!\n'); // Đây là nội dung sẽ hiện trên trình duyệt
});

// BẮT BUỘC: Lắng nghe ở cổng 3000
server.listen(3000, '0.0.0.0', () => {
  console.log('Server đang chạy tại http://localhost:3000/');
});