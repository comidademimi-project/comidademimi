import { describe, expect, it } from 'vitest';
import { ReservationWindow } from '../src/modules/menus/domain/reservation-window.js';

describe('ReservationWindow', () => {
  it('allows reservations inside the configured window', () => {
    const window = ReservationWindow.create(
      new Date('2026-08-02T18:00:00.000Z'),
      new Date('2026-08-02T22:00:00.000Z')
    );

    expect(window.allows(new Date('2026-08-02T20:00:00.000Z'))).toBe(true);
  });

  it('rejects invalid windows', () => {
    expect(() =>
      ReservationWindow.create(
        new Date('2026-08-02T22:00:00.000Z'),
        new Date('2026-08-02T18:00:00.000Z')
      )
    ).toThrow('Reservation window must open before it closes.');
  });
});

