export const CROP_OPTIONS = [
  { key: 'orchard', label: 'Orchards (Fruit & Vine)', icon: 'apple' },
  { key: 'veg', label: 'Vegetables (Tomato, Chilli)', icon: 'sprout' },
  { key: 'row', label: 'Row Crops (Cane, Cotton)', icon: 'wheat' },
  { key: 'leafy', label: 'Onion, Groundnut & Leafy', icon: 'cloud-rain' },
];

export const CROP_DATA = {
  orchard: {
    sys: 'Mauli Round Drip Pipe (16mm)',
    desc: 'Round drip pipes at 40–50 cm spacing for long-life orchards & vineyards.',
    water: 62,
    yield: 35,
    pump: 45,
    baseL: 370000,
  },
  veg: {
    sys: 'Mauli Flat Drip Pipe (16mm)',
    desc: 'Flat drip pipes for low-pressure crop watering — practical and cost-effective for seasonal vegetables.',
    water: 68,
    yield: 42,
    pump: 50,
    baseL: 320000,
  },
  row: {
    sys: 'Mauli Round Drip Pipe (20mm)',
    desc: 'High-uniformity round drip built for long lateral runs in sugarcane, cotton, and banana.',
    water: 58,
    yield: 38,
    pump: 42,
    baseL: 450000,
  },
  leafy: {
    sys: 'Mauli Rain Pipe (40mm / 50mm)',
    desc: 'Rain-like overhead spray covering 4–7m width for dense onion, groundnut & greens.',
    water: 52,
    yield: 30,
    pump: 38,
    baseL: 260000,
  },
};

export const SOIL_PROFILES = [
  { value: '1', label: 'Medium Loamy Soil (Balanced infiltration)' },
  { value: '1.15', label: 'Light / Sandy Soil (High evaporation loss)' },
  { value: '0.92', label: 'Heavy Black Cotton Soil (Slow infiltration)' },
];
