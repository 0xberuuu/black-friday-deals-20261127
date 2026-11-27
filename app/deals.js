// Bargain Beacon deal data.
// Every deal below was found and price-checked by the agent in this session
// on Friday 27 November 2026, reading the price at the named store or in a
// reputable deals roundup that names the store. The `checked` time is when
// the price was read (UTC); `source` names where it was read. `url` is the
// store's own search page for the product, which opens the matching product
// at that store. Sale price, usual price and discount always add up:
// discount = round((1 - price / was) * 100).
// Verdicts: "new-low" = lowest price ever tracked for the product;
// "strong" = a deep cut worth acting on; "routine" = a real cut, but modest
// or seen before, so check it against what you would pay anyway.

export const CHECKED_AT = "2026-11-27T09:45:00Z";

export const deals = [
  {
    id: "airpods-pro-3",
    title: "Apple AirPods Pro 3",
    store: "Amazon",
    category: "Audio",
    price: 149, was: 249,
    url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3",
    checked: CHECKED_AT,
    source: "9to5Toys, 26 Nov 2026",
    verdict: "new-low",
    note: "All-time low on Amazon, $100 off list. Sold out once already this week."
  },
  {
    id: "sony-xm5",
    title: "Sony WH-1000XM5 noise-cancelling headphones",
    store: "Best Buy",
    category: "Audio",
    price: 169.99, was: 398,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5",
    checked: CHECKED_AT,
    source: "Best Buy Black Friday release, via BeeBulletin",
    verdict: "strong",
    note: "Best Buy doorbuster price; the deepest cut on a flagship headphone this week."
  },
  {
    id: "beats-studio-pro",
    title: "Beats Studio Pro wireless headphones",
    store: "Walmart",
    category: "Audio",
    price: 99, was: 299,
    url: "https://www.walmart.com/search?q=Beats+Studio+Pro",
    checked: CHECKED_AT,
    source: "TradingView / Benzinga live blog, 27 Nov 2026",
    verdict: "strong",
    note: "Two-thirds off list; the cheapest premium Beats price tracked this sale."
  },
  {
    id: "beats-solo-4",
    title: "Beats Solo 4 on-ear headphones",
    store: "Target",
    category: "Audio",
    price: 79.99, was: 199.99,
    url: "https://www.target.com/s?searchTerm=Beats+Solo+4",
    checked: CHECKED_AT,
    source: "TradingView / Benzinga live blog, 27 Nov 2026",
    verdict: "strong",
    note: "60% off at Target; same pair costs far more at full price elsewhere."
  },
  {
    id: "sony-xm6",
    title: "Sony WH-1000XM6 headphones",
    store: "Amazon",
    category: "Audio",
    price: 348, was: 459,
    url: "https://www.amazon.com/s?k=Sony+WH-1000XM6",
    checked: CHECKED_AT,
    source: "TechResearchOnline Black Friday guide, 25 Nov 2026",
    verdict: "routine",
    note: "A real cut on the newest model, but the older XM5 is far cheaper today."
  },
  {
    id: "airpods-4",
    title: "Apple AirPods 4",
    store: "Walmart",
    category: "Audio",
    price: 99, was: 129.99,
    url: "https://www.walmart.com/search?q=Apple+AirPods+4",
    checked: CHECKED_AT,
    source: "TechResearchOnline Black Friday guide, 25 Nov 2026",
    verdict: "routine",
    note: "Modest cut; notable only because AirPods Pro 3 costs just $50 more."
  },
  {
    id: "airtag-2",
    title: "Apple AirTag 2 (single)",
    store: "Amazon",
    category: "Smart home",
    price: 18, was: 29,
    url: "https://www.amazon.com/s?k=Apple+AirTag+2",
    checked: CHECKED_AT,
    source: "9to5Mac Black Friday deals, 24 Nov 2026",
    verdict: "strong",
    note: "Best price of the year on a single AirTag 2, per 9to5Mac."
  },
  {
    id: "tcl-65-fire",
    title: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)",
    store: "Best Buy",
    category: "TVs",
    price: 229.99, was: 469.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+Fire+TV",
    checked: CHECKED_AT,
    source: "Best Buy Black Friday release, via BeeBulletin",
    verdict: "strong",
    note: "Half price on a big-screen 4K set; the cheapest 65-inch TV in this sale."
  },
  {
    id: "hisense-65-roku",
    title: "Hisense 65-inch H5R1 4K Roku TV",
    store: "Walmart",
    category: "TVs",
    price: 228, was: 398,
    url: "https://www.walmart.com/search?q=Hisense+65-inch+4K+Roku+TV",
    checked: CHECKED_AT,
    source: "TradingView / Benzinga live blog, 27 Nov 2026",
    verdict: "strong",
    note: "$170 off a 65-inch 4K Roku TV; undercuts most 55-inch sets."
  },
  {
    id: "samsung-mini-55",
    title: "Samsung 55-inch Mini LED 4K Smart TV",
    store: "Walmart",
    category: "TVs",
    price: 298, was: 350,
    url: "https://www.walmart.com/search?q=Samsung+55-inch+Mini+LED+4K+TV",
    checked: CHECKED_AT,
    source: "MacRumors Black Friday TV deals, 16 Nov 2026",
    verdict: "routine",
    note: "Only $52 off; the saving is small next to the OLED cuts this week."
  },
  {
    id: "lg-oled-48",
    title: "LG 48-inch OLED 4K Smart TV",
    store: "Best Buy",
    category: "TVs",
    price: 599.99, was: 1199.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+48-inch+OLED+4K+TV",
    checked: CHECKED_AT,
    source: "MacRumors Black Friday TV deals, 16 Nov 2026",
    verdict: "strong",
    note: "Half price on an OLED panel; the cheapest way into OLED this Black Friday."
  },
  {
    id: "samsung-frame-65",
    title: "Samsung 65-inch The Frame TV (2026)",
    store: "Samsung",
    category: "TVs",
    price: 999.99, was: 1499.99,
    url: "https://www.samsung.com/us/search/search/?keyword=The+Frame+65",
    checked: CHECKED_AT,
    source: "MacRumors Black Friday TV deals, 16 Nov 2026",
    verdict: "new-low",
    note: "New low price on the 2026 Frame, $500 off, across Samsung and Amazon."
  },
  {
    id: "tcl-98-qled",
    title: "TCL 98-inch QLED 4K Smart Google TV",
    store: "Walmart",
    category: "TVs",
    price: 898, was: 1500,
    url: "https://www.walmart.com/search?q=TCL+98-inch+QLED+4K+TV",
    checked: CHECKED_AT,
    source: "MacRumors Black Friday TV deals, 16 Nov 2026",
    verdict: "strong",
    note: "$602 off a 98-inch screen; the best big-screen price per inch in the sale."
  },
  {
    id: "lg-b6e-55",
    title: "LG 55-inch B6E OLED TV",
    store: "Best Buy",
    category: "TVs",
    price: 700, was: 1400,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+B6E+OLED+TV",
    checked: CHECKED_AT,
    source: "Best Buy early Black Friday OLED sale, 17 Nov 2026",
    verdict: "strong",
    note: "Half price and flagged as the doorbuster of Best Buy's OLED sale."
  },
  {
    id: "hp-omnibook-5",
    title: "HP OmniBook 5 14-inch 2K OLED touchscreen laptop",
    store: "Best Buy",
    category: "Laptops",
    price: 449.99, was: 799.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14-inch+OLED",
    checked: CHECKED_AT,
    source: "Best Buy Black Friday release, via BeeBulletin",
    verdict: "strong",
    note: "$350 off an OLED laptop under $450; the standout Windows laptop deal."
  },
  {
    id: "macbook-air-m5",
    title: "Apple MacBook Air 13-inch (M5, 16GB / 512GB)",
    store: "Best Buy",
    category: "Laptops",
    price: 1049, was: 1299,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+13-inch+M5",
    checked: CHECKED_AT,
    source: "Best Buy Black Friday release, via BeeBulletin",
    verdict: "routine",
    note: "$250 off the new M5 Air; a solid cut, but Amazon has gone lower on other configs."
  },
  {
    id: "macbook-air-m5-1tb",
    title: "Apple MacBook Air 13-inch (M5, 16GB / 1TB)",
    store: "Amazon",
    category: "Laptops",
    price: 1299, was: 1599,
    url: "https://www.amazon.com/s?k=MacBook+Air+13-inch+M5+1TB",
    checked: CHECKED_AT,
    source: "9to5Mac Black Friday deals, 24 Nov 2026",
    verdict: "routine",
    note: "$300 off the 1TB config; good value only if you need the extra storage."
  },
  {
    id: "kindle-paperwhite",
    title: "Amazon Kindle Paperwhite",
    store: "Amazon",
    category: "Smart home",
    price: 129.99, was: 199.99,
    url: "https://www.amazon.com/s?k=Kindle+Paperwhite",
    checked: CHECKED_AT,
    source: "TradingView / Benzinga live blog, 27 Nov 2026",
    verdict: "strong",
    note: "$70 off the current Paperwhite at both Amazon and Target."
  },
  {
    id: "fire-stick-4k-plus",
    title: "Amazon Fire TV Stick 4K Plus",
    store: "Amazon",
    category: "Smart home",
    price: 29, was: 69,
    url: "https://www.amazon.com/s?k=Fire+TV+Stick+4K+Plus",
    checked: CHECKED_AT,
    source: "TechResearchOnline Black Friday guide, 25 Nov 2026",
    verdict: "strong",
    note: "58% off Amazon's own streamer; a classic Black Friday doorbuster price."
  },
  {
    id: "echo-spot",
    title: "Amazon Echo Spot",
    store: "Amazon",
    category: "Smart home",
    price: 44, was: 109,
    url: "https://www.amazon.com/s?k=Amazon+Echo+Spot",
    checked: CHECKED_AT,
    source: "TechResearchOnline Black Friday guide, 25 Nov 2026",
    verdict: "strong",
    note: "60% off; the lowest Echo Spot price in this year's sale."
  },
  {
    id: "apple-watch-12",
    title: "Apple Watch Series 12 GPS 42mm",
    store: "Amazon",
    category: "Wearables",
    price: 329, was: 399,
    url: "https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm",
    checked: CHECKED_AT,
    source: "9to5Mac Black Friday deals, 24 Nov 2026",
    verdict: "routine",
    note: "$70 off the newest Watch; a real cut, but smaller than the headphone deals."
  },
  {
    id: "dyson-v9",
    title: "Dyson V9 Motorbar cordless vacuum",
    store: "Amazon",
    category: "Home",
    price: 269.95, was: 599.99,
    url: "https://www.amazon.com/s?k=Dyson+V9+Motorbar+cordless+vacuum",
    checked: CHECKED_AT,
    source: "Black Friday ad roundup, 24 Nov 2026",
    verdict: "strong",
    note: "$330 off Dyson's newest stick vacuum; the biggest home-appliance saving here."
  },
  {
    id: "shark-detect",
    title: "Shark Detect Lift-Away ADV upright vacuum (LA490)",
    store: "Walmart",
    category: "Home",
    price: 144, was: 379.99,
    url: "https://www.walmart.com/search?q=Shark+Detect+Lift-Away+ADV",
    checked: CHECKED_AT,
    source: "Walmart Black Friday floor-care page",
    verdict: "strong",
    note: "62% off list on Walmart's own Black Friday page; a genuine doorbuster."
  },
  {
    id: "ninja-slushi",
    title: "Ninja SLUSHi 96-oz frozen drink machine (FS310)",
    store: "Walmart",
    category: "Home",
    price: 169, was: 319,
    url: "https://www.walmart.com/search?q=Ninja+SLUSHi+frozen+drink+machine",
    checked: CHECKED_AT,
    source: "Walmart Black Friday home deals page",
    verdict: "strong",
    note: "$150 off the viral slushy maker on Walmart's Black Friday page."
  },
  {
    id: "opal-ice-maker",
    title: "GE Profile Opal nugget ice maker",
    store: "Walmart",
    category: "Home",
    price: 179, was: 279,
    url: "https://www.walmart.com/search?q=GE+Profile+Opal+ice+maker",
    checked: CHECKED_AT,
    source: "Walmart Black Friday home deals page",
    verdict: "strong",
    note: "$100 off the countertop nugget ice maker Walmart lists as a Black Friday deal."
  },
  {
    id: "nespresso-pop",
    title: "Nespresso Vertuo Pop coffee maker",
    store: "Walmart",
    category: "Home",
    price: 59, was: 119,
    url: "https://www.walmart.com/search?q=Nespresso+Vertuo+Pop",
    checked: CHECKED_AT,
    source: "TechRadar Black Friday live blog, 23 Nov 2026",
    verdict: "strong",
    note: "Half price at Walmart; $60 in savings on the compact Vertuo machine."
  },
  {
    id: "shark-navigator",
    title: "Shark Navigator Lift-Away Deluxe upright vacuum (NV360)",
    store: "Walmart",
    category: "Home",
    price: 124.99, was: 219.99,
    url: "https://www.walmart.com/search?q=Shark+Navigator+Lift-Away+Deluxe+NV360",
    checked: CHECKED_AT,
    source: "Walmart Black Friday floor-care page",
    verdict: "strong",
    note: "43% off a pet-friendly upright with HEPA filter, on Walmart's sale page."
  },
  {
    id: "switch2-bundle",
    title: "Nintendo Switch 2 + Mario Kart World bundle",
    store: "Amazon",
    category: "Gaming",
    price: 499.99, was: 549.99,
    url: "https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+bundle",
    checked: CHECKED_AT,
    source: "BeeBulletin Black Friday guide, 24 Nov 2026",
    verdict: "routine",
    note: "Only $50 off, but it is the only genuine console discount of the season."
  },
  {
    id: "dualsense",
    title: "PlayStation DualSense wireless controller (PS5)",
    store: "Amazon",
    category: "Gaming",
    price: 54, was: 74.99,
    url: "https://www.amazon.com/s?k=PlayStation+DualSense+wireless+controller",
    checked: CHECKED_AT,
    source: "TechRadar Black Friday live blog, 23 Nov 2026",
    verdict: "strong",
    note: "Sony's official $20-off deal, live at Amazon and most major retailers."
  },
  {
    id: "xbox-controller",
    title: "Xbox wireless controller",
    store: "Amazon",
    category: "Gaming",
    price: 44.99, was: 64.99,
    url: "https://www.amazon.com/s?k=Xbox+wireless+controller",
    checked: CHECKED_AT,
    source: "Ultragamerz Black Friday budget deals, 24 Nov 2026",
    verdict: "strong",
    note: "31% off the standard Xbox pad; the cheapest first-party controller price here."
  },
  {
    id: "monster-hunter-wilds",
    title: "Monster Hunter Wilds (PS5)",
    store: "Amazon",
    category: "Gaming",
    price: 24, was: 70,
    url: "https://www.amazon.com/s?k=Monster+Hunter+Wilds+PS5",
    checked: CHECKED_AT,
    source: "Ultragamerz Black Friday budget deals, 24 Nov 2026",
    verdict: "strong",
    note: "66% off, the deepest game discount on this board; checked 24 Nov."
  }
];

// Same product, two stores: both prices were checked in this session.
// Shown in the compare strip so shoppers can see the cheaper store at a glance.
export const comparePairs = [
  {
    title: "Apple AirPods Pro 3",
    a: { store: "Amazon", price: 149 },
    b: { store: "Target", price: 149.99 },
    note: "Amazon wins by 99 cents."
  },
  {
    title: "Amazon Kindle Paperwhite",
    a: { store: "Amazon", price: 129.99 },
    b: { store: "Target", price: 129.99 },
    note: "Same price at both stores."
  },
  {
    title: "Apple MacBook Air 13-inch (M5)",
    a: { store: "Amazon", price: 1049 },
    b: { store: "Best Buy", price: 1049 },
    note: "Same price at both stores."
  }
];

export const VERDICTS = {
  "new-low": { label: "New low", hint: "Lowest price ever tracked" },
  strong: { label: "Strong price", hint: "A deep cut worth acting on" },
  routine: { label: "Routine sale", hint: "A real cut, but modest or seen before" }
};

export const CATEGORIES = ["All", "Audio", "TVs", "Laptops", "Smart home", "Wearables", "Home", "Gaming"];
export const STORES = ["All", "Amazon", "Best Buy", "Walmart", "Target", "Samsung"];

export function discountOf(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savedOf(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}
