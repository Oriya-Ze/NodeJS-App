require('dotenv').config();
const http = require('http')
const fs = require('fs')
const { error } = require('console')
const countFruits = require('./count')
const port = process.env.PORT || 8080
const mongoUrl = process.env.MONGO_URL
if (!mongoUrl) {
    console.error("MONGO_URL is not set!");
    process.exit(1);
}

const server = http.createServer(async function(req, res) {
    if (req.url === '/count') {
        try {
            const total = await countFruits(mongoUrl);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ total }));
        } catch (err) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Server error' }));
        }
        return;
    }
    res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`
    <h1 id="title">Loading...</h1>
    <script>
      fetch('/count')
        .then(res => res.json())
        .then(data => {
          document.getElementById('title').textContent =
            'Total fruits is: ' + data.total;
        });
    </script>
  `);
})

server.listen(port, function(error) {
    if (error) {
       console.log('Something went wrong', error) 
    } else {
        console.log('Server is listening on port ' + port)
    }
})
