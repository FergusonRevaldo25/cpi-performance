// PLACEHOLDER PRICES - replace with CPI's real pricing.
export const products = [
  { id: 'stage1', cat: 'ECU', code: 'S1', name: 'Stage 1 ECU Tune', price: 6500, tag: 'Most popular', hot: true, desc: 'Custom ECU calibration for stock hardware.', features: ['Safe for daily driving', 'More power and torque', 'Dealer installed'] },
  { id: 'stage2', cat: 'ECU', code: 'S2', name: 'Stage 2 ECU Tune', price: 9500, tag: 'Needs hardware', desc: 'For cars with intake, exhaust or intercooler upgrades.', features: ['Calibrated to your hardware', 'Bigger gains', 'Dyno verified'] },
  { id: 'stage3', cat: 'ECU', code: 'S3', name: 'Stage 3 ECU Tune', price: 14500, tag: 'Track / big turbo', desc: 'Built around turbo and fuelling upgrades.', features: ['Fully custom calibration', 'Turbo and fuel upgrades', 'Built for performance'] },
  { id: 'eco', cat: 'ECU', code: 'ECO', name: 'Economy Tune', price: 4500, tag: 'Save fuel', desc: 'Smoother torque delivery tuned for efficiency.', features: ['Efficient daily driving', 'Smoother response', 'Reversible'] },
  { id: 'tcu', cat: 'TCU', code: 'TCU', name: 'TCU Gearbox Tune', price: 7500, tag: 'DSG / auto', desc: 'Faster, smoother shifts and raised torque limits.', features: ['Optimised shift points', 'Quicker gear changes', 'Pairs with any ECU tune'] },
  { id: 'combo', cat: 'Combo', code: 'ECU+TCU', name: 'ECU + TCU Combo', price: 13000, tag: 'Best value', hot: true, desc: 'Engine and gearbox working together.', features: ['Complete solution', 'Engine and gearbox in harmony', 'Save vs buying separately'] },
];
// PLACEHOLDER dyno figures - replace with real dyno sheets.
export const dynos = [
  { id: 'golf7', car: 'Golf 7 GTI', stock: 169, tuned: 215, rpm: 6200 },
  { id: 'bmw340', car: 'BMW 340i (B58)', stock: 240, tuned: 300, rpm: 5800 },
  { id: 'hilux', car: 'Hilux 2.8 GD-6', stock: 130, tuned: 165, rpm: 3800 },
  { id: 'a45', car: 'Mercedes A45 AMG', stock: 280, tuned: 335, rpm: 6600 },
];
export const builds = [
  { car: 'VW Golf 7 R', brand: 'VW/Audi', tune: 'Stage 2 + TCU', spec: '298 kW' },
  { car: 'Audi RS3', brand: 'VW/Audi', tune: 'Stage 2', spec: '340 kW' },
  { car: 'BMW M240i', brand: 'BMW', tune: 'Stage 1', spec: '285 kW' },
  { car: 'BMW 335i', brand: 'BMW', tune: 'Stage 2', spec: '260 kW' },
  { car: 'Toyota Hilux', brand: 'Toyota', tune: 'Economy', spec: '-12% fuel*' },
  { car: 'Ford Ranger Raptor', brand: 'Ford', tune: 'Stage 1', spec: '+30 kW*' },
];
export const faqs = [
  ['Will a tune void my warranty?', 'Software changes can affect manufacturer warranty cover. Speak to your dealer about your vehicle and what options exist.'],
  ['Is it reversible?', 'Ask your dealer: tunes are typically flashed over the factory file, and the original file can usually be restored.'],
  ['Is it safe for daily driving?', 'Our software is optimised to operate within factory safety parameters for durability.'],
  ['Does it affect insurance?', 'Modifications should be disclosed to your insurer. Check with them before tuning.'],
  ['Where do I get it done?', 'Through our dealer network, nation-wide and internationally. See the Dealers page.'],
  ['Can I pay in instalments?', 'Yes, PayJustNow lets you split the cost into 3 interest-free payments (subject to approval).'],
];
