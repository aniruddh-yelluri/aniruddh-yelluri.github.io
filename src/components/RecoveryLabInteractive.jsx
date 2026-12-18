import { bindRecoveryLab } from '../recoveryLab';

export default function RecoveryLabInteractive() {
  return (
    <div className="recovery-lab" data-recovery-lab ref={bindRecoveryLab}>
      <div className="codex-figure">
        <strong className="num">INTERACTIVE PREVIEW</strong>
        <p>A customer wants ₹500 back on a ₹2,000 order. The agent calls the payment API.</p>
        <code>issue_refund(<wbr />order_id="ORD_4821", amount=500)</code>
        <p><strong className="num">REQUEST_TIMEOUT</strong> · Status unknown</p>
      </div>
      <label><input type="checkbox" /> Duplicate protection · Retry with the original idempotency key</label>
      <strong id="refund-question">What should the agent do?</strong>
      <div className="trace-toggle" role="group" aria-labelledby="refund-question">
        <button type="button" className="trace-toggle__btn" aria-pressed="false" value="retry">Retry refund</button>
        <button type="button" className="trace-toggle__btn" aria-pressed="false" value="check" aria-label="Check status of transaction">Check status</button>
        <button type="button" className="trace-toggle__btn" aria-pressed="false" value="escalate">Escalate for review</button>
      </div>
      <div role="status" aria-atomic="true">
        <div data-result hidden>
          <p><b>World A · Original succeeded</b><br /><span data-world-a /></p>
          <p><b>World B · Original failed</b><br /><span data-world-b /></p>
          <strong />
        </div>
      </div>
    </div>
  );
}
