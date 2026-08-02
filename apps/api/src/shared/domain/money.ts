export class Money {
  private constructor(private readonly amountInCents: number) {}

  static fromCents(amountInCents: number): Money {
    if (!Number.isInteger(amountInCents) || amountInCents < 0) {
      throw new Error('Money amount must be a non-negative integer in cents.');
    }

    return new Money(amountInCents);
  }

  static zero(): Money {
    return new Money(0);
  }

  get cents(): number {
    return this.amountInCents;
  }

  multiply(quantity: number): Money {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error('Quantity must be a positive integer.');
    }

    return new Money(this.amountInCents * quantity);
  }

  isGreaterThan(other: Money): boolean {
    return this.amountInCents > other.amountInCents;
  }
}

