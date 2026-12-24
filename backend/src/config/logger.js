const fs = require('fs');
const path = require('path');

const isServerless = Boolean(process.env.VERCEL);

let combinedStream = null;
let errorStream = null;

if (!isServerless) {
  try {
    const LOG_DIR = path.join(__dirname, '..', '..', 'logs');
    if (!fs.existsSync(LOG_DIR)) fs.mkdirSync(LOG_DIR, { recursive: true });
    combinedStream = fs.createWriteStream(path.join(LOG_DIR, 'combined.log'), { flags: 'a' });
    errorStream = fs.createWriteStream(path.join(LOG_DIR, 'error.log'), { flags: 'a' });
  } catch (err) {
    console.warn('[logger] File logging disabled:', err.message);
  }
}

const fmtArg = (a) => {
  if (typeof a === 'object') {
    try { return JSON.stringify(a); } catch { return String(a); }
  }
  return String(a);
};

const write = (stream, level, args) => {
  if (!stream) return;
  const line = `[${new Date().toISOString()}] [${level}] ${args.map(fmtArg).join(' ')}\n`;
  stream.write(line);
};

module.exports = {
  combinedStream: combinedStream || process.stdout,
  errorStream: errorStream || process.stderr,
  info: (...args) => {
    write(combinedStream, 'INFO', args);
    console.log(...args);
  },
  warn: (...args) => {
    write(combinedStream, 'WARN', args);
    console.warn(...args);
  },
  error: (...args) => {
    write(combinedStream, 'ERROR', args);
    write(errorStream, 'ERROR', args);
    console.error(...args);
  },
};