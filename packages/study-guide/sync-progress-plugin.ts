import type { Plugin } from 'vite';
import { readFileSync, writeFileSync } from 'node:fs';

interface SyncItem {
  id: string;
  text: string;
  type: string;
  checked: boolean;
}

/** Strip all non-alphanumeric chars (except spaces), collapse whitespace */
function normalize(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

export function syncProgressPlugin(studyPlanPath: string): Plugin {
  return {
    name: 'sync-progress',
    configureServer(server) {
      server.middlewares.use('/api/sync-progress', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end();
          return;
        }

        let body = '';
        req.on('data', (chunk: Buffer) => { body += chunk.toString(); });
        req.on('end', () => {
          try {
            const { items } = JSON.parse(body) as { items: SyncItem[] };
            const lines = readFileSync(studyPlanPath, 'utf-8').split('\n');

            for (const item of items) {
              // Normalize item text and take first 40 chars for matching
              const needle = normalize(item.text).substring(0, 40);

              for (let i = 0; i < lines.length; i++) {
                const lower = lines[i].toLowerCase();
                if (
                  (lower.includes('- [ ]') || lower.includes('- [x]')) &&
                  normalize(lines[i]).includes(needle)
                ) {
                  lines[i] = item.checked
                    ? lines[i].replace('- [ ]', '- [x]')
                    : lines[i].replace('- [x]', '- [ ]');
                  break;
                }
              }
            }

            writeFileSync(studyPlanPath, lines.join('\n'), 'utf-8');
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: true }));
          } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: String(err) }));
          }
        });
      });
    },
  };
}
