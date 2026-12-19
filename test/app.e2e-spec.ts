import { execFile } from 'node:child_process';
import path from 'node:path';
import { describe, it } from 'vitest';

describe('Local API integration flow', () => {
  it('exercises the API against isolated local services', async () => {
    await new Promise<void>((resolve, reject) => {
      execFile(process.execPath, [path.join(process.cwd(), 'test', 'full-flow.mjs')], {
        cwd: process.cwd(),
        timeout: 180_000,
        maxBuffer: 4 * 1024 * 1024,
      }, (error, stdout, stderr) => {
        if (error) {
          reject(new Error([error.message, stdout, stderr].filter(Boolean).join('\n')));
          return;
        }
        resolve();
      });
    });
  }, 200_000);
});
