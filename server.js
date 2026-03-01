const http = require('http');
const https = require('https');

const API_KEY = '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';

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', 'https://freelanceros.net');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }
  if (req.method !== 'POST' || req.url !== '/chat') {
    res.writeHead(404); res.end(); return;
  }

  let body = '';
  req.on('data', chunk => body += chunk);
  req.on('end', () => {
    const options = {
      hostname: 'api.anthropic.com',
      path: '/v1/messages',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01'
      }
    };

    const proxy = https.request(options, (apiRes) => {
      let data = '';
      apiRes.on('data', chunk => data += chunk);
      apiRes.on('end', () => {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(data);
      });
    });

    proxy.on('error', (e) => {
      res.writeHead(500); res.end(JSON.stringify({ error: e.message }));
    });

    proxy.write(body);
    proxy.end();
  });
});

server.listen(process.env.PORT || 3001, () => console.log('✅ Deal Coach live!'));
