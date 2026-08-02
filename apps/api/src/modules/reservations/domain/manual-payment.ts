import { Money } from '../../../shared/domain/money.js';

export type ManualPaymentMethod = 'transfer' | 'cash' | 'card_terminal' | 'other';
export type ManualPaymentStatus = 'pending_review' | 'confirmed' | 'rejected';

export type ManualPaymentInput = {
  method: ManualPaymentMethod;
  amount: Money;
  reference?: string;
};

export class ManualPayment {
  private constructor(
    readonly method: ManualPaymentMethod,
    readonly amount: Money,
    readonly reference: string | undefined,
    readonly status: ManualPaymentStatus
  ) {}

  static submit(input: ManualPaymentInput): ManualPayment {
    if (input.amount.cents <= 0) {
      throw new Error('Payment amount must be greater than zero.');
    }

    return new ManualPayment(input.method, input.amount, input.reference, 'pending_review');
  }

  confirm(): ManualPayment {
    return new ManualPayment(this.method, this.amount, this.reference, 'confirmed');
  }

  reject(): ManualPayment {
    return new ManualPayment(this.method, this.amount, this.reference, 'rejected');
  }
}

