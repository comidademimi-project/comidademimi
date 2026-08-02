import { describe, expect, it } from 'vitest';
import { ReservationDraft } from '../src/modules/reservations/domain/reservation-draft.js';
import { Money } from '../src/shared/domain/money.js';

describe('ReservationDraft', () => {
  it('calculates total from unit price and quantity', () => {
    const reservation = ReservationDraft.create({
      menuItemId: 'menu-item-1',
      customerName: 'Cliente Demo',
      customerPhone: '5555555555',
      unitPrice: Money.fromCents(8500),
      quantity: 2,
      deposit: Money.fromCents(5000)
    });

    expect(reservation.total.cents).toBe(17000);
    expect(reservation.deposit.cents).toBe(5000);
  });

  it('rejects deposits greater than the reservation total', () => {
    expect(() =>
      ReservationDraft.create({
        menuItemId: 'menu-item-1',
        customerName: 'Cliente Demo',
        customerPhone: '5555555555',
        unitPrice: Money.fromCents(8500),
        quantity: 1,
        deposit: Money.fromCents(9000)
      })
    ).toThrow('Deposit cannot be greater than reservation total.');
  });
});

