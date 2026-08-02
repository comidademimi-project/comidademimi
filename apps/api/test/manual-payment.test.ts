import { describe, expect, it } from 'vitest';
import { ManualPayment } from '../src/modules/reservations/domain/manual-payment.js';
import { Money } from '../src/shared/domain/money.js';

describe('ManualPayment', () => {
  it('starts pending review when a customer submits payment information', () => {
    const payment = ManualPayment.submit({
      method: 'transfer',
      amount: Money.fromCents(5000),
      reference: 'Transferencia 123'
    });

    expect(payment.status).toBe('pending_review');
  });

  it('can be manually confirmed by operation', () => {
    const payment = ManualPayment.submit({
      method: 'cash',
      amount: Money.fromCents(3000)
    });

    expect(payment.confirm().status).toBe('confirmed');
  });
});

