// Small API to load test. It has the limits a real service has:
// 10 requests run at once (like a database connection pool), each takes about 100 ms,
// up to 100 more wait in line, and anything beyond that gets a 503.
const http = require('node:http');

const POOL = Number(process.env.POOL ?? 10);
const QUEUE = Number(process.env.QUEUE ?? 100);
const WORK_MS = Number(process.env.WORK_MS ?? 100);
const PORT = Number(process.env.PORT ?? 8080);

const packages = [
  { id: 1, name: 'Mini', gb: 5 },
  { id: 2, name: 'Standard', gb: 20 },
  { id: 3, name: 'Max', gb: 50 },
];

let running = 0;
const waiting = [];

function next() {
  while (running < POOL && waiting.length) {
    running++;
    const reply = waiting.shift();
    setTimeout(() => {
      running--;
      reply(200, { packages });
      next();
    }, WORK_MS);
  }
}

http.createServer((req, res) => {
  const reply = (status, body) => {
    res.writeHead(status, { 'content-type': 'application/json' });
    res.end(JSON.stringify(body));
  };
  if (req.url === '/health') return reply(200, { ok: true });
  if (req.method !== 'GET' || req.url !== '/packages') return reply(404, { error: 'not found' });
  if (running >= POOL && waiting.length >= QUEUE) return reply(503, { error: 'busy' });
  waiting.push(reply);
  next();
}).listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
