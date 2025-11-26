const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3000;

// MIME类型映射
const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.wav': 'audio/wav',
    '.mp4': 'video/mp4',
    '.woff': 'application/font-woff',
    '.ttf': 'application/font-ttf',
    '.eot': 'application/vnd.ms-fontobject',
    '.otf': 'application/font-otf',
    '.wasm': 'application/wasm'
};

const server = http.createServer((req, res) => {
    // 解析URL
    const parsedUrl = url.parse(req.url);
    let pathname = parsedUrl.pathname;
    
    // 默认路由
    if (pathname === '/') {
        pathname = '/index.html';
    }
    
    // 构建文件路径
    const filePath = path.join(__dirname, pathname);
    
    // 获取文件扩展名
    const extname = String(path.extname(filePath)).toLowerCase();
    const mimeType = mimeTypes[extname] || 'application/octet-stream';
    
    // 读取文件
    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                // 文件不存在
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end(`
                    <!DOCTYPE html>
                    <html>
                    <head>
                        <title>404 - 页面未找到</title>
                        <style>
                            body {
                                font-family: Arial, sans-serif;
                                text-align: center;
                                padding: 50px;
                                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                                color: white;
                                min-height: 100vh;
                                margin: 0;
                            }
                            .container {
                                max-width: 600px;
                                margin: 0 auto;
                            }
                            h1 {
                                font-size: 72px;
                                margin-bottom: 20px;
                            }
                            p {
                                font-size: 18px;
                                margin-bottom: 30px;
                            }
                            a {
                                color: white;
                                text-decoration: none;
                                background: rgba(255,255,255,0.2);
                                padding: 10px 20px;
                                border-radius: 5px;
                                transition: background 0.3s;
                            }
                            a:hover {
                                background: rgba(255,255,255,0.3);
                            }
                        </style>
                    </head>
                    <body>
                        <div class="container">
                            <h1>404</h1>
                            <p>页面未找到</p>
                            <a href="/">返回首页</a>
                        </div>
                    </body>
                    </html>
                `, 'utf-8');
            } else {
                // 服务器错误
                res.writeHead(500);
                res.end(`服务器错误: ${error.code}`);
            }
        } else {
            // 成功返回文件
            res.writeHead(200, { 'Content-Type': mimeType });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log(`🚀 内容工厂Agent 原型服务器已启动！`);
    console.log(`📱 本地访问地址: http://localhost:${PORT}`);
    console.log(`🌐 网络访问地址: http://0.0.0.0:${PORT}`);
    console.log(`\n💡 提示：`);
    console.log(`   - 在浏览器中打开 http://localhost:${PORT} 查看原型`);
    console.log(`   - 按 Ctrl+C 停止服务器`);
    console.log(`\n📱 手机访问方法：`);
    console.log(`   1. 确保手机和电脑在同一WiFi网络`);
    console.log(`   2. 查看电脑IP地址 (ipconfig/ifconfig)`);
    console.log(`   3. 在手机浏览器访问 http://[你的IP]:${PORT}`);
});

// 优雅关闭
process.on('SIGINT', () => {
    console.log('\n👋 服务器已关闭');
    process.exit(0);
});