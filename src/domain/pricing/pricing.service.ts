type PricingTier = {
    min: number;
    max: number;
    pricePerKg: number;
  };
  
  export function calculatePrice(
    tiers: PricingTier[],
    quantity: number,
  ) {
    const tier = tiers.find(
      t => quantity >= t.min && quantity <= t.max,
    );
  
    if (!tier) {
      throw new Error('No pricing tier found for quantity');
    }
  
    return {
      pricePerKg: tier.pricePerKg,
      totalCost: quantity * tier.pricePerKg,
    };
  }
  