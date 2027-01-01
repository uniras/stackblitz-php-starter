# stackblitz-php-starter

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/uniras/stackblitz-php-starter)

Run PHP in your browser on StackBlitz, powered by [@php-wasm/node](https://www.npmjs.com/package/@php-wasm/node).

## Usage

- Put your pages in `public/`. Edit, then reload the preview.
- Keep shared code and SQLite files outside `public/`.
- Use the PHP CLI with `node php.js`:

```bash
node php.js -v
node php.js your-script.php
```

To change the PHP version, edit `'8.4'` in both `server.js` and `php.js`.

## Limitations

- File locking is stubbed (`fs-ext-stub`), because native modules
  may not load on StackBlitz. Do not write to the same SQLite file
  from multiple processes.
- Sessions are lost when the server restarts.
- For development only, not for production.
