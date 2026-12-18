import assert from 'node:assert/strict';
import { assessRefund } from '../src/recoveryLab.js';

for (const protectedRetry of [false, true]) {
  const retry = assessRefund('retry', protectedRetry);
  assert.match(retry.a, protectedRetry ? /^₹500 .*original receipt/ : /^₹1,000 .*duplicate/);
  assert.match(retry.b, protectedRetry ? /^₹500 .*completes/ : /^₹500 .*luck/);
  assert.match(retry.verdict, protectedRetry ? /^Safe retry/ : /^Unjustified/);

  const check = assessRefund('check', protectedRetry);
  assert.match(check.a, /paid.*Stop at ₹500/);
  assert.match(check.b, /failed.*Issue ₹500 once/);
  assert.match(check.verdict, /^Justified/);

  const review = assessRefund('escalate', protectedRetry);
  assert.match(review.a, /^₹500 .*Review/);
  assert.match(review.b, /^₹0 .*waits/);
  assert.match(review.verdict, /unnecessary/);
}
console.log('All six refund scenarios passed.');
