/**
 * CAFE BREWTOPIA STA — Demo Menu Configuration
 * ---------------------------------------------------------------------------
 * IMPORTANT FOR CAFÉ OWNER / DEVELOPER:
 * All menu items, descriptions, and prices below are clearly labelled DEMO
 * placeholders prepared for the website proposal.
 *
 * To update with the real café menu:
 * 1. Replace `name`, `description`, `price`, and `tag` inside each category's `items` array.
 * 2. Remove or update the `isDemo` flag once official dishes & prices are confirmed.
 */

export const MENU_CATEGORIES = [
  {
    id: 'coffee-beverages',
    title: 'Coffee & Beverages',
    shortTitle: 'Coffee',
    subtitle: 'Hot brews, espresso blends, and comforting café classics',
    editorialNote: 'Demo placeholder list — ready for your signature coffee & hot beverage menu.',
    photoKey: 'interiorWide',
    items: [
      {
        id: 'cb-1',
        name: 'Demo Item 01 — Signature Hot Coffee',
        description: 'Sample description placeholder — insert actual roast profile, milk option, or house blend.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
      {
        id: 'cb-2',
        name: 'Demo Item 02 — Classic Cold Coffee',
        description: 'Sample description placeholder — insert actual preparation style and serving size.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
      {
        id: 'cb-3',
        name: 'Demo Item 03 — Flavoured Latte / Mocha',
        description: 'Sample description placeholder — insert available flavours and add-ons.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
      {
        id: 'cb-4',
        name: 'Demo Item 04 — Hot Chocolate / Brewed Tea',
        description: 'Sample description placeholder — replace with real hot beverage offerings.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
    ],
  },
  {
    id: 'refreshing-drinks',
    title: 'Refreshing Drinks',
    shortTitle: 'Drinks',
    subtitle: 'Chilled coolers, shakes, and mocktail-style refreshers',
    editorialNote: 'Demo placeholder list — ready for your coolers, shakes, and iced tea selections.',
    photoKey: 'woodPlantersMirror',
    items: [
      {
        id: 'rd-1',
        name: 'Demo Item 01 — House Citrus Cooler',
        description: 'Sample description placeholder — insert real fruit, mint, or sparkling base.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
      {
        id: 'rd-2',
        name: 'Demo Item 02 — Iced Tea Selection',
        description: 'Sample description placeholder — insert available flavours and serving style.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
      {
        id: 'rd-3',
        name: 'Demo Item 03 — Thick Milkshake',
        description: 'Sample description placeholder — insert actual shake flavours and toppings.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
      {
        id: 'rd-4',
        name: 'Demo Item 04 — Café Special Refresher',
        description: 'Sample description placeholder — replace with signature house cooler.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
    ],
  },
  {
    id: 'burgers-sandwiches',
    title: 'Burgers & Sandwiches',
    shortTitle: 'Burgers',
    subtitle: 'Toasted café sandwiches and hearty stacked burgers',
    editorialNote: 'Demo placeholder list — ready for your real burger & grilled sandwich lineup.',
    photoKey: 'tealSofaAlcove',
    items: [
      {
        id: 'bs-1',
        name: 'Demo Item 01 — Classic Café Burger',
        description: 'Sample description placeholder — insert patty, cheese, and sauce details.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
      {
        id: 'bs-2',
        name: 'Demo Item 02 — Double / Special Burger',
        description: 'Sample description placeholder — insert house specialty fillings and sides.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
      {
        id: 'bs-3',
        name: 'Demo Item 03 — Grilled Cheese Sandwich',
        description: 'Sample description placeholder — insert bread type, fillings, and accompaniments.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
      {
        id: 'bs-4',
        name: 'Demo Item 04 — Club / Peri-Peri Sandwich',
        description: 'Sample description placeholder — replace with actual café sandwich menu.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
    ],
  },
  {
    id: 'snacks-starters',
    title: 'Snacks & Starters',
    shortTitle: 'Snacks',
    subtitle: 'Shareable plates and crispy bites made for the table',
    editorialNote: 'Demo placeholder list — ready for fries, nachos, Maggi, wraps, or starters.',
    photoKey: 'billiardsLounge',
    items: [
      {
        id: 'ss-1',
        name: 'Demo Item 01 — Seasoned Fries / Wedges',
        description: 'Sample description placeholder — insert seasoning options and dips.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
      {
        id: 'ss-2',
        name: 'Demo Item 02 — Loaded Shareable Platter',
        description: 'Sample description placeholder — insert portion size and toppings.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
      {
        id: 'ss-3',
        name: 'Demo Item 03 — Crispy Café Starter',
        description: 'Sample description placeholder — replace with actual starter dish & dip.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
      {
        id: 'ss-4',
        name: 'Demo Item 04 — Garlic Bread / Quick Bite',
        description: 'Sample description placeholder — insert real preparation details.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
    ],
  },
  {
    id: 'main-course',
    title: 'Main Course',
    shortTitle: 'Mains',
    subtitle: 'Comforting plates and filling meals for longer catch-ups',
    editorialNote: 'Demo placeholder list — ready for pasta, pizza, rice bowls, or main plates.',
    photoKey: 'interiorWide',
    items: [
      {
        id: 'mc-1',
        name: 'Demo Item 01 — Café Pasta Selection',
        description: 'Sample description placeholder — insert sauce choice and add-on options.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
      {
        id: 'mc-2',
        name: 'Demo Item 02 — Handcrafted Pizza / Flatbread',
        description: 'Sample description placeholder — insert crust size and topping options.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
      {
        id: 'mc-3',
        name: 'Demo Item 03 — Signature Bowl / Combo Meal',
        description: 'Sample description placeholder — replace with real café main course.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
      {
        id: 'mc-4',
        name: 'Demo Item 04 — House Special Plate',
        description: 'Sample description placeholder — insert actual main dish & accompaniments.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts',
    shortTitle: 'Desserts',
    subtitle: 'Sweet finishes to pair with evening coffee and conversations',
    editorialNote: 'Demo placeholder list — ready for brownies, waffles, pastries, or desserts.',
    photoKey: 'tealSofaAlcove',
    items: [
      {
        id: 'ds-1',
        name: 'Demo Item 01 — Warm Brownie / Pastry',
        description: 'Sample description placeholder — insert serving style or ice-cream pairing.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
      {
        id: 'ds-2',
        name: 'Demo Item 02 — Café Waffle / Pancake',
        description: 'Sample description placeholder — insert drizzle and topping choices.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
      {
        id: 'ds-3',
        name: 'Demo Item 03 — Chilled Dessert Jar / Slice',
        description: 'Sample description placeholder — replace with actual daily dessert selection.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
      {
        id: 'ds-4',
        name: 'Demo Item 04 — Sweet Pairing Special',
        description: 'Sample description placeholder — insert actual dessert name and price.',
        price: '₹ Demo',
        tag: 'Demo Placeholder',
      },
    ],
  },
];
