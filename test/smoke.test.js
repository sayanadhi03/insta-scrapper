const { spawn } = require('child_process');
const axios = require('axios');

let serverProc;

beforeAll(async () => {
  // Start the server as a child process with a dummy RapidAPI key so it doesn't exit on startup
  serverProc = spawn('node', ['index.js'], {
    env: { ...process.env, YOUR_RAPIDAPI_KEY: 'test_key' },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  // Wait for the server to print the ready message
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Server did not start in time')), 8000);

    serverProc.stdout.on('data', (chunk) => {
      const s = chunk.toString();
      if (s.includes('Server running')) {
        clearTimeout(timeout);
        resolve();
      }
    });

    serverProc.on('error', (err) => reject(err));
    serverProc.on('exit', (code) => reject(new Error('Server exited early: ' + code)));
  });
});

afterAll(() => {
  if (serverProc && !serverProc.killed) {
    serverProc.kill();
  }
});

test('health route responds with backend running message', async () => {
  const res = await axios.get('http://localhost:5000/');
  expect(res.data).toBe('Backend is running!');
});
