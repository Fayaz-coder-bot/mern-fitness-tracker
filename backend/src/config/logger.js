const fs = require('fs');
const path = require('path');

const LOG_DIR = path.join(__dirname, '..', '..', 'logs');
if (!fs.existsSync(LOG_DIR)) fs.mkdirSync(LOG_DIR, { recursive: true });

const combinedStream = fs.createWriteStream(
  path.join(LOG_DIR, 'combined.log'),
  { flags: 'a' }
);
const errorStream = fs.createWriteStream(path.join(LOG_DIR, 'error.log'), {
  flags: 'a',
});

const fmtArg = (a) => {
  if (typeof a === 'object') {
    try {
      return JSON.stringify(a);
    } catch {
      return String(a);
    }
  }
  return String(a);
};

const write = (stream, level, args) => {
  const line = `[${new Date().toISOString()}] [${level}] ${args
    .map(fmtArg)
    .join(' ')}\n`;
  stream.write(line);
};

module.exports = {
  combinedStream,
  errorStream,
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