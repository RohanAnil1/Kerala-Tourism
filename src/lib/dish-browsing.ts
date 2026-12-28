import type { Dish, DishType } from '@/data/gods-own-flavours';

export const courseLabels: Record<DishType, string> = {
  breakfast: 'Breakfast & breads',
  rice: 'Rice & meals',
  curry: 'Curries',
  seafood: 'Seafood',
  'side-dish': 'Sides & relishes',
  snack: 'Snacks',
  'street-food': 'Street food',
  dessert: 'Sweets & payasam',
  festive: 'Festive food',
  beverage: 'Drinks',
};

const regionDistricts = {
  malabar: ['Kasaragod', 'Kannur', 'Wayanad', 'Kozhikode', 'Malappuram'],
  central: ['Palakkad', 'Thrissur', 'Ernakulam', 'Idukki', 'Kottayam'],
  south: ['Alappuzha', 'Pathanamthitta', 'Kollam', 'Thiruvananthapuram'],
};

export const regionOptions = [
  { value: 'malabar', label: 'Malabar & the north' },
  { value: 'central', label: 'Central Kerala' },
  { value: 'south', label: 'Southern Kerala' },
  { value: 'statewide', label: 'Across Kerala' },
];

// A district association describes where a dish is well known, not the only place it is cooked.
export function dishRegions(dish: Pick<Dish, 'popularIn'>): string[] {
  const regions = Object.entries(regionDistricts)
    .filter(([, names]) => names.some(name => dish.popularIn.some(place => place.includes(name))))
    .map(([region]) => region);
  return dish.popularIn.some(place => /^All\b/.test(place)) || !regions.length ? [...regions, 'statewide'] : regions;
}
