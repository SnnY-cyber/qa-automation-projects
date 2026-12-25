// A small mobile carrier app to test: sign in, top up, buy a package, switch to eSIM.
// Everything lives in memory, so every scenario starts with its own subscriber.
import { randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';

const PORT = Number(process.env.PORT ?? 4180);
const PACKAGES = [
  { id: 'mini', name: 'Mini 5 GB', price: 100 },
  { id: 'standard', name: 'Standard 20 GB', price: 250 },
];
const page = readFileSync(new URL('./index.html', import.meta.url));
const subscribers = new Map(); // phone -> subscriber
const sessions = new Map(); // token -> { phone, expired }
let nextPhone = 5550000001;

const view = ({ phone, balance, sim, activePackage }) => ({ phone, balance, sim, activePackage });

function handle({ method, path, body, headers }) {
  const route = `${method} ${path}`;

  if (route === 'POST /test/subscribers') {
    const subscriber = { phone: String(nextPhone++), pin: '1234', balance: body.balance ?? 0, sim: 'physical', activePackage: null, wrongPins: 0, purchases: new Map() };
    subscribers.set(subscriber.phone, subscriber);
    return [201, { phone: subscriber.phone, pin: subscriber.pin }];
  }
  if (route === 'POST /test/expire-sessions') {
    for (const session of sessions.values()) if (session.phone === body.phone) session.expired = true;
    return [200, {}];
  }
  if (route === 'POST /api/login') {
    const subscriber = subscribers.get(body.phone);
    if (subscriber?.wrongPins >= 3) return [423, { error: 'Your account is locked' }];
    if (!subscriber || subscriber.pin !== body.pin) {
      if (subscriber) subscriber.wrongPins++;
      return [401, { error: 'Phone number or PIN is wrong' }];
    }
    subscriber.wrongPins = 0;
    const token = randomUUID();
    sessions.set(token, { phone: subscriber.phone, expired: false });
    return [200, { token }];
  }

  const session = sessions.get(headers.authorization?.replace('Bearer ', ''));
  if (!session) return [401, { error: 'Sign in first' }];
  if (session.expired) return [401, { error: 'Your session has expired' }];
  const subscriber = subscribers.get(session.phone);

  if (route === 'GET /api/me') return [200, view(subscriber)];
  if (route === 'GET /api/packages') return [200, PACKAGES];
  if (route === 'POST /api/top-ups') {
    if (!Number.isInteger(body.amount) || body.amount < 20 || body.amount > 500) return [422, { error: 'Enter an amount from 20 to 500 TL' }];
    subscriber.balance += body.amount;
    return [201, view(subscriber)];
  }
  if (route === 'POST /api/purchases') {
    const key = headers['idempotency-key'];
    if (key && subscriber.purchases.has(key)) return [200, view(subscriber)];
    const item = PACKAGES.find(({ id }) => id === body.packageId);
    if (!item) return [404, { error: 'There is no such package' }];
    if (subscriber.balance < item.price) return [402, { error: 'Your balance is not enough' }];
    subscriber.balance -= item.price;
    subscriber.activePackage = item.name;
    if (key) subscriber.purchases.set(key, item.id);
    return [201, view(subscriber)];
  }
  if (route === 'POST /api/esim') {
    subscriber.sim = 'eSIM';
    return [200, view(subscriber)];
  }
  return [404, { error: 'Not found' }];
}

createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  if (!pathname.startsWith('/api') && !pathname.startsWith('/test')) {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    return res.end(page);
  }
  let raw = '';
  for await (const chunk of req) raw += chunk;
  const [status, data] = handle({ method: req.method, path: pathname, body: raw ? JSON.parse(raw) : {}, headers: req.headers });
  res.writeHead(status, { 'content-type': 'application/json' });
  res.end(JSON.stringify(data));
}).listen(PORT, () => console.log(`App on http://localhost:${PORT}`));
