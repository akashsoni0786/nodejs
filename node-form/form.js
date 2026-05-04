const http = require('http');
const fs = require('fs');
const querystring = require('querystring');

const server = http.createServer((req, res) => {
    fs.readFile('form.html', 'utf-8', (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end("404 Not Found");
        } else if(req.url == '/'){
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.write(data);
        } else if(req.url == '/submit'){
            const userdata = [];
            req.on('data', chunk => {
                userdata.push(chunk);
            });
            req.on('end', () => {
                const parsedData = Buffer.concat(userdata).toString();
                console.log('Form Data:', querystring.parse(parsedData));
                fs.appendFile('userdata.txt', JSON.stringify(querystring.parse(parsedData)) + '\n', (err) => {
                    if (err) {
                        console.error('Error writing to file:', err);
                    }
                });
            });
           
            res.write('<h1>Form submitted successfully!</h1>');
            res.end();
        }
        res.end();
    });
});

server.listen(3000, () => {
  console.log('Server is running on port 3000');
});