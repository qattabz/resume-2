const http = require('http');
const PORT = process.env.PORT || 4610;
const acceptedTokens = new Set();

function reply(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

function requestBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let length = 0;
    req.on('data', (chunk) => {
      length += chunk.length;
      if (length > 16384) {
        reject(new Error('request_too_large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('error', reject);
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      try {
        if (req.headers['content-type']?.startsWith('application/json')) {
          return resolve(JSON.parse(raw));
        }
        if (req.headers['content-type']?.startsWith('application/x-www-form-urlencoded')) {
          return resolve(Object.fromEntries(new URLSearchParams(raw)));
        }
        reject(new Error('unsupported_content_type'));
      } catch (error) {
        reject(error);
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '', 'http://localhost');
  const pathname = url.pathname;
  if (pathname !== '/turnstile/v0/siteverify') {
    return reply(res, 404, { error: 'Endpoint not defined' });
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return reply(res, 405, { error: 'Method not allowed' });
  }

  try {
    const body = await requestBody(req);
    if (
      typeof body.secret !== 'string' || !body.secret ||
      typeof body.response !== 'string' || !body.response ||
      body.response.length > 2048
    ) {
      return reply(res, 400, { error: 'invalid_request' });
    }
    if (body.secret !== 'mock-secret-for-local-test-only') {
      return reply(res, 200, { success: false, 'error-codes': ['invalid-input-secret'] });
    }
    if (body.response !== 'valid-simulation-token' || acceptedTokens.has(body.response)) {
      return reply(res, 200, { success: false, 'error-codes': ['timeout-or-duplicate'] });
    }
    acceptedTokens.add(body.response);
    return reply(res, 200, {
      success: true,
      challenge_ts: new Date().toISOString(),
      hostname: 'resume.test',
      action: 'chat',
      cdata: null
    });
  } catch (error) {
    if (error.message === 'request_too_large') return reply(res, 413, { error: 'request_too_large' });
    if (error.message === 'unsupported_content_type') return reply(res, 415, { error: 'unsupported_media_type' });
    if (error instanceof SyntaxError) return reply(res, 400, { error: 'invalid_json' });
    return reply(res, 500, { error: 'mock_failure' });
  }
});

server.listen(PORT);
