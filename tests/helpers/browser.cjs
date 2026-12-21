const fs = require('node:fs');
const path = require('node:path');

let engine;
try {
  engine = require('playwright').chromium;
} catch {
  engine = require(path.resolve(__dirname, '../../../bluex/node_modules/playwright')).chromium;
}

const defaultChrome = fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined;

const chromium = {
  async launch(options = {}) {
    const executablePath = process.env.CHROME_PATH || defaultChrome;
    return engine.launch({
      headless: true,
      args: ['--no-sandbox'],
      ...options,
      ...(executablePath ? { executablePath } : {}),
    });
  },
};

module.exports = { chromium };
