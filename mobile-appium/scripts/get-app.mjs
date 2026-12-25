// Downloads the demo store from its release page and checks that it is the file these tests were written for.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';

const url = 'https://github.com/saucelabs/my-demo-app-android/releases/download/2.3.0/mda-2.3.0-27.apk';
const sha256 = 'bd3a3d6f2d50e076b2701ed2cc6a0ca82157b40a7033cf5be9f5d084b6591ec8';
const file = new URL('../app/demo-store.apk', import.meta.url);
const hash = (data) => createHash('sha256').update(data).digest('hex');

if (existsSync(file) && hash(readFileSync(file)) === sha256) process.exit();
const response = await fetch(url);
if (!response.ok) throw new Error(`The app could not be downloaded: HTTP ${response.status}`);
const apk = Buffer.from(await response.arrayBuffer());
if (hash(apk) !== sha256) throw new Error('The downloaded app is not the expected version');
mkdirSync(new URL('.', file), { recursive: true });
writeFileSync(file, apk);
console.log('Demo store 2.3.0 downloaded');
