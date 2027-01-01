import { createServer } from 'node:http';
import { join } from 'node:path';
import { PHP, PHPRequestHandler } from '@php-wasm/universal';
import { loadNodeRuntime, createNodeFsMountHandler } from '@php-wasm/node';

const port = Number(process.env.PORT ?? 3000);
const cwd = process.cwd();

const handler = new PHPRequestHandler({
  documentRoot: join(cwd, 'public'),
  absoluteUrl: `http://localhost:${port}`,
  cookieStore: false,
  maxPhpInstances: 1,
  phpFactory: async () => {
    const php = new PHP(
      await loadNodeRuntime('8.4', { emscriptenOptions: { processId: 1 } })
    );
    php.mkdir(cwd);
    await php.mount(cwd, createNodeFsMountHandler(cwd));
    php.chdir(cwd);
    return php;
  },
});

createServer(async (req, res) => {
  try {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const headers = Object.fromEntries(
      Object.entries(req.headers).map(([k, v]) => [k, String(v)])
    );
    const result = await handler.request({
      method: req.method,
      url: req.url,
      headers,
      body: new Uint8Array(Buffer.concat(chunks)),
    });
    res.writeHead(result.httpStatusCode, result.headers);
    res.end(result.bytes);
    if (result.errors) console.error(result.errors);
  } catch (e) {
    console.error(e);
    res.writeHead(500, { 'content-type': 'text/html; charset=utf-8' });
    res.end(e.response?.bytes ?? 'Internal Server Error');
  }
}).listen(port, () => console.log(`http://localhost:${port}`));
