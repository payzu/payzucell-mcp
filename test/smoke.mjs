#!/usr/bin/env node
import assert from 'node:assert/strict';
import { smokeContract } from './smoke-contract.mjs';

await smokeContract({
  env: (apiUrl) => ({ PAYZUCELL_API_KEY: 'fixture-key', PAYZUCELL_API_URL: apiUrl }),
  authorization: 'Bearer fixture-key',
  async check(call) {
    const image = await call('payments_qr_code', { paymentId: 'pay_1' }, { type: 'image/png', body: 'png' });
    assert.deepEqual(image.content, { type: 'image', mimeType: 'image/png', data: btoa('png') });
  },
});
