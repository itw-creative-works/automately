/**
 * The package loads with the native part of this computer and answers one harmless call.
 * No case moves the mouse, types a key or reads the screen: each would act on the real desktop.
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { describe, test } = require('workkit-core/test');

const ROOT = path.join(__dirname, '..');
const skip = !fs.existsSync(path.join(ROOT, 'dist', 'index.js')) && 'dist/ is not in git, so a fresh clone has nothing to load';

describe('automately', { skip }, () => {
  test('getWindows() answers the open windows', async () => {
    const { getWindows, Window } = require(ROOT);
    const windows = await getWindows();
    assert.ok(Array.isArray(windows));
    assert.ok(windows.every((each) => each instanceof Window));
  });
});
