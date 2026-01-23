import { matchDealer } from '../dealer-matching.service';

describe('DealerMatchingService', () => {

  it('should ignore dealers that do not have enough stock', () => {
    const dealers = [
      { id: 'dealer-1', stockKg: 40 },
      { id: 'dealer-2', stockKg: 100 },
    ];

    const orderQuantityKg = 80;

    const result = matchDealer(dealers, orderQuantityKg);

    expect(result.id).toBe('dealer-2');
  });

  it('should select the nearest dealer when multiple dealers have enough stock', () => {
    const dealers = [
      {
        id: 'dealer-far',
        stockKg: 100,
        location: { lat: 0, lng: 0 },
      },
      {
        id: 'dealer-near',
        stockKg: 100,
        location: { lat: 1, lng: 1 },
      },
    ];

    const farmerLocation = { lat: 1.1, lng: 1.1 };
    const orderQuantityKg = 50;

    const result = matchDealer(dealers, orderQuantityKg, farmerLocation);

    expect(result.id).toBe('dealer-near');
  });

  it('should select the dealer with the lowest total price when multiple dealers have enough stock', () => {
    const dealers = [
      {
        id: 'dealer-expensive',
        stockKg: 100,
        location: { lat: 0, lng: 0 },
        pricingTiers: [
          { min: 0, max: 50, pricePerKg: 25 },
          { min: 50, max: 100, pricePerKg: 22 },
        ],
      },
      {
        id: 'dealer-cheap',
        stockKg: 100,
        location: { lat: 0, lng: 0 },
        pricingTiers: [
          { min: 0, max: 50, pricePerKg: 20 },
          { min: 50, max: 100, pricePerKg: 18 },
        ],
      },
    ];

    const orderQuantityKg = 80;

    // Pass pricing function
    const result = matchDealer(dealers, orderQuantityKg, undefined, (tiers, qty) => {
      const tier = tiers.find(t => qty >= t.min && qty <= t.max)!;
      return tier.pricePerKg * qty;
    });

    expect(result.id).toBe('dealer-cheap');
  });

});
