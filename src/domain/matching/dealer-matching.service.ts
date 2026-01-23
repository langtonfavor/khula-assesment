type Location = { lat: number; lng: number };

type PricingTier = { min: number; max: number; pricePerKg: number };

type Dealer = {
  id: string;
  stockKg: number;
  location?: Location;
  pricingTiers?: PricingTier[];
};

function distance(a: Location, b: Location) {
  const dx = a.lat - b.lat;
  const dy = a.lng - b.lng;
  return Math.sqrt(dx * dx + dy * dy);
}

export function matchDealer(
  dealers: Dealer[],
  requiredQuantityKg: number,
  farmerLocation?: Location,
  pricingFn?: (tiers: PricingTier[], qty: number) => number,
): Dealer {
  const eligible = dealers.filter(d => d.stockKg >= requiredQuantityKg);

  if (!eligible.length) throw new Error('No dealer has sufficient stock');

  let selected = eligible[0];

  if (farmerLocation) {
    let minDistance = distance(selected.location!, farmerLocation);
    for (const d of eligible) {
      const dist = distance(d.location!, farmerLocation);
      if (dist < minDistance) {
        selected = d;
        minDistance = dist;
      }
    }
  }

  if (pricingFn) {
    let cheapest = selected;
    let minCost = pricingFn(cheapest.pricingTiers!, requiredQuantityKg);

    for (const d of eligible) {
      const cost = pricingFn(d.pricingTiers!, requiredQuantityKg);
      if (cost < minCost) {
        cheapest = d;
        minCost = cost;
      }
    }

    selected = cheapest;
  }

  return selected;
}
