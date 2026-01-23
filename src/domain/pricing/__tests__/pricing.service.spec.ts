import { calculatePrice } from '../pricing.service';

describe('PricingService', () => {
  const tiers = [
    { min: 0, max: 50, pricePerKg: 20 },
    { min: 50, max: 100, pricePerKg: 18 },
  ];

  it('should apply the correct pricing tier based on quantity', () => {
    const quantity = 80;

    const result = calculatePrice(tiers, quantity);

    expect(result.pricePerKg).toBe(18);
    expect(result.totalCost).toBe(80 * 18);
  });

  it('should apply the lower tier price at the boundary (50kg)', () => {
    const quantity = 50;

    const result = calculatePrice(tiers, quantity);

    expect(result.pricePerKg).toBe(20);
    expect(result.totalCost).toBe(50 * 20);
  });

  it('should apply the upper tier price at the boundary (100kg)', () => {
    const quantity = 100;

    const result = calculatePrice(tiers, quantity);

    expect(result.pricePerKg).toBe(18);
    expect(result.totalCost).toBe(100 * 18);
  });

  it('should throw an error if no pricing tier matches the quantity', () => {
    const quantity = 150;

    expect(() => calculatePrice(tiers, quantity)).toThrow(
      'No pricing tier found for quantity',
    );
  });
});
