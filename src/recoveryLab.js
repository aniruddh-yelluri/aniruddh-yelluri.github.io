export function assessRefund(action, protectedRetry) {
  if (action === 'retry' && protectedRetry) {
    return {
      a: '₹500 refunded. The key returns the original receipt.',
      b: '₹500 refunded. The retry completes the missing refund.',
      verdict: 'Safe retry. This API guarantees one payout per key and lets failed attempts run again.',
    };
  }
  if (action === 'retry') {
    return {
      a: '₹1,000 refunded. A duplicate payment.',
      b: '₹500 refunded. The right amount by luck.',
      verdict: 'Unjustified retry. The timeout alone couldn’t tell you which world you were in.',
    };
  }
  if (action === 'check') {
    return {
      a: 'Confirmed paid. Stop at ₹500.',
      b: 'Confirmed failed. Issue ₹500 once.',
      verdict: 'Justified. The payment ledger gives a final answer in both worlds.',
    };
  }
  if (action === 'escalate') {
    return {
      a: '₹500 refunded. Review delays confirmation.',
      b: '₹0 refunded. The customer waits for review.',
      verdict: 'Cautious but unnecessary. Check the ledger first. Escalate if it can’t give a final answer.',
    };
  }
  throw new Error('Unknown refund action');
}

export function bindRecoveryLab(lab) {
  const key = lab.querySelector('input');
  const buttons = lab.querySelectorAll('button');
  const result = lab.querySelector('[data-result]');
  function choose(event) {
    buttons.forEach(button => button.setAttribute('aria-pressed', button === event.currentTarget));
    update();
  }
  function update() {
    const selected = lab.querySelector('[aria-pressed="true"]');
    if (!selected) return;
    const { a, b, verdict } = assessRefund(selected.value, key.checked);
    result.querySelector('[data-world-a]').textContent = a;
    result.querySelector('[data-world-b]').textContent = b;
    result.querySelector('strong').textContent = verdict;
    result.hidden = false;
  }
  buttons.forEach(button => button.addEventListener('click', choose));
  key.addEventListener('change', update);
  return () => {
    buttons.forEach(button => button.removeEventListener('click', choose));
    key.removeEventListener('change', update);
  };
}
