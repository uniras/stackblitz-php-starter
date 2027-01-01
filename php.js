import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime, createNodeFsMountHandler } from '@php-wasm/node';

const cwd = process.cwd();
const php = new PHP(
  await loadNodeRuntime('8.4', { emscriptenOptions: { processId: 1 } })
);
php.mkdir(cwd);
await php.mount(cwd, createNodeFsMountHandler(cwd));
php.chdir(cwd);

const res = await php.cli(['php', ...process.argv.slice(2)]);
const pipe = async (from, to) => {
  for await (const chunk of from) to.write(chunk);
};
await Promise.all([
  pipe(res.stdout, process.stdout),
  pipe(res.stderr, process.stderr),
]);
process.exit(await res.exitCode);
