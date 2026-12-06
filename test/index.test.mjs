import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';

test('secfin-ts-semver-vuln-matcher', () => {
  assert.equal(mod.isVulnerable('1.4.2', '1.0.0', '1.4.5'), true);
  assert.equal(mod.isVulnerable('1.4.5', '1.0.0', '1.4.5'), false);
});
