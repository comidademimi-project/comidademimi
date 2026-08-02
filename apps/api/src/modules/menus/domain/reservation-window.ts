export class ReservationWindow {
  private constructor(
    readonly opensAt: Date,
    readonly closesAt: Date
  ) {}

  static create(opensAt: Date, closesAt: Date): ReservationWindow {
    if (opensAt.getTime() >= closesAt.getTime()) {
      throw new Error('Reservation window must open before it closes.');
    }

    return new ReservationWindow(opensAt, closesAt);
  }

  allows(date: Date): boolean {
    const time = date.getTime();

    return time >= this.opensAt.getTime() && time <= this.closesAt.getTime();
  }
}

