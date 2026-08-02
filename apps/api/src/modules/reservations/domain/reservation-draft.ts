import { Money } from '../../../shared/domain/money.js';

export type ReservationDraftInput = {
  menuItemId: string;
  customerName: string;
  customerPhone: string;
  unitPrice: Money;
  quantity: number;
  deposit: Money;
};

export class ReservationDraft {
  private constructor(
    readonly menuItemId: string,
    readonly customerName: string,
    readonly customerPhone: string,
    readonly quantity: number,
    readonly total: Money,
    readonly deposit: Money
  ) {}

  static create(input: ReservationDraftInput): ReservationDraft {
    if (input.menuItemId.trim().length === 0) {
      throw new Error('Menu item is required.');
    }

    if (input.customerName.trim().length === 0) {
      throw new Error('Customer name is required.');
    }

    if (input.customerPhone.trim().length === 0) {
      throw new Error('Customer phone is required.');
    }

    const total = input.unitPrice.multiply(input.quantity);

    if (input.deposit.isGreaterThan(total)) {
      throw new Error('Deposit cannot be greater than reservation total.');
    }

    return new ReservationDraft(
      input.menuItemId,
      input.customerName,
      input.customerPhone,
      input.quantity,
      total,
      input.deposit
    );
  }
}

