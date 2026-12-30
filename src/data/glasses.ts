/** When the specs and prices below were last checked. Shown on every page. */
export const CHECKED = "December 2026";

export type Source = { label: string; url: string };

export type Glasses = {
  slug: string;
  name: string;
  brand: string;
  price: string; // USD, as reported in CHECKED
  bestFor: string;
  tagline: string;
  specs: {
    resolution: string;
    refresh: string;
    brightness: string; // manufacturer claim
    fov: string;
    weight: string;
    tracking: string;
    audio?: string;
  };
  pros: string[];
  cons: string[];
  verdict: string;
  /** Things sources disagree on, so readers know what to double-check. */
  conflicts?: string;
  sources: Source[];
  buyUrl?: string; // affiliate link; the button is hidden until this is set
};

// Ordered by our recommendation for gaming. This is an editorial judgement from
// published specs and reviews. Never describe it as testing unless you test.
export const GLASSES: Glasses[] = [
  {
    slug: "viture-beast",
    name: "VITURE Beast",
    brand: "VITURE",
    price: "$549",
    bestFor: "Best all-round for handheld gaming",
    tagline: "The widest, brightest VITURE display, with tracking built into the glasses.",
    specs: {
      resolution: "1920 × 1200 per eye",
      refresh: "120Hz",
      brightness: "Up to 1,250 nits",
      fov: "58° (diagonal)",
      weight: "88 g regular / 90 g large",
      tracking: "3DoF, built in",
    },
    pros: [
      "Widest view and highest claimed brightness in this list",
      "Sharper 1200p panels, and 16:10 matches the Steam Deck's screen shape",
      "Can pin the screen in place without an app",
      "Electronic lens dimming with nine levels",
    ],
    cons: [
      "Among the heavier pairs here",
      "120Hz arrived in an update after launch, so install the latest firmware first",
    ],
    verdict:
      "On paper this is the most complete pair for a Steam Deck or ROG Ally: wide view, bright 1200p panels, 120Hz and built-in tracking for $549. It is also the simplest choice if a Switch 2 matters to you, because VITURE makes the dock that connects it.",
    conflicts: "Prices move with sales; reviewers have seen it from $489 to $549.",
    sources: [
      { label: "VITURE: The Beast", url: "https://www.viture.com/academy/xr-glasses/the-beast" },
      { label: "Analog Stick Gaming review", url: "https://www.analogstickgaming.com/hardware-1/viture-beast-xr-glasses-review" },
      { label: "GameSpot buying guide", url: "https://www.gamespot.com/articles/viture-beast-xr-glasses-buying-guide/1100-6539569/" },
    ],
  },
  {
    slug: "xreal-1-pro-plus",
    name: "XREAL 1 Pro+",
    brand: "XREAL",
    price: "$599",
    bestFor: "Best stable, pinned screen",
    tagline: "October 2026 update to the One Pro: same optics and X1 chip, much brighter.",
    specs: {
      resolution: "1920 × 1080 per eye",
      refresh: "120Hz",
      brightness: "Up to 1,200 nits (perceived)",
      fov: "57°",
      weight: "Not confirmed",
      tracking: "3DoF, built in (X1 chip)",
    },
    pros: [
      "Tracking runs on the glasses, so the pinned screen works with any video source",
      "1,200 nits against the One Pro's 700",
      "AI HDR and smoother 2D-to-3D conversion are new",
    ],
    cons: [
      "1080p, where VITURE offers 1200p",
      "On sale only since October 15, 2026, so there are few long-term reviews",
    ],
    verdict:
      "If a rock-steady anchored screen is what you want, this replaces the One Pro as the XREAL to buy at the same list price. Consider the older One Pro only when it is clearly discounted.",
    sources: [
      { label: "Android Headlines: launch, price, specs", url: "https://www.androidheadlines.com/2026/10/xreal-1-pro-plus-launch-price-specs.html" },
      { label: "Techaeris: 1 Pro+ upgrades the flagship", url: "https://techaeris.com/2026/10/18/xreal-1-pro-upgrades-the-flagship/" },
    ],
  },
  {
    slug: "rayneo-air-4-pro",
    name: "RayNeo Air 4 Pro",
    brand: "RayNeo",
    price: "$299",
    bestFor: "Best value",
    tagline: "HDR10 and 1,200 nits for about half the price of the flagships.",
    specs: {
      resolution: "1920 × 1080 per eye",
      refresh: "120Hz",
      brightness: "Up to 1,200 nits, HDR10",
      fov: "46–47°",
      weight: "76 g (without nose pads)",
      tracking: "None (the screen moves with your head)",
      audio: "Tuned with Bang & Olufsen",
    },
    pros: [
      "The cheapest pair here by a wide margin",
      "HDR10 support, which most rivals lack",
      "One of the lightest",
    ],
    cons: [
      "No head tracking, so you can't pin the screen in place",
      "Narrowest view in this list",
    ],
    verdict:
      "The low-risk way to find out whether you like gaming on glasses. You give up a pinned screen and some width. If you mostly play handheld on trains and sofas, you may not miss either.",
    conflicts:
      "RayNeo's own FAQ says there is no 3DoF tracking, but at least one major review lists it. We go with RayNeo.",
    sources: [
      { label: "RayNeo product page and FAQ", url: "https://www.rayneo.com/products/rayneo-air-4-pro-ar-glasses" },
      { label: "Android Authority review", url: "https://www.androidauthority.com/rayneo-air-4-pro-review-3659545/" },
      { label: "Tom's Hardware review", url: "https://www.tomshardware.com/peripherals/wearable-tech/rayneo-air-4-pro-ar-glasses-review" },
    ],
  },
  {
    slug: "rog-xreal-r1",
    name: "ROG XREAL R1",
    brand: "ASUS ROG / XREAL",
    price: "$849",
    bestFor: "Best for consoles and desktop PCs",
    tagline: "Comes with an HDMI and DisplayPort dock, plus a 240Hz mode with a catch.",
    specs: {
      resolution: "1920 × 1080 per eye",
      refresh: "120Hz; 240Hz with Frame Rate Boost",
      brightness: "Up to 700 nits",
      fov: "57°",
      weight: "91 g",
      tracking: "3DoF, built in",
      audio: "Sound by Bose",
    },
    pros: [
      "The included dock has two HDMI 2.0 ports and one DisplayPort 1.4, so consoles and desktop PCs plug straight in",
      "Fastest refresh rate of any pair here",
      "Built-in tracking",
    ],
    cons: [
      "The 240Hz mode halves vertical resolution (1920 × 540, scaled up), and reviewers call it visibly softer",
      "The most expensive pair here",
    ],
    verdict:
      "Buy it for the dock, not the 240Hz badge. If you want a PS5, Xbox or desktop PC on your glasses without hunting for adapters, it solves that in one box. Handheld players get the same width of view for less from the XREAL 1 Pro+.",
    conflicts: "ASUS lists 91 g; Tom's Hardware measured about 87 g.",
    sources: [
      { label: "ASUS ROG product page", url: "https://rog.asus.com/us/glasses/rog-xreal-r1/" },
      { label: "Tom's Hardware review", url: "https://www.tomshardware.com/peripherals/wearable-tech/asus-rog-xreal-r1-review" },
    ],
  },
  {
    slug: "viture-luma-pro",
    name: "VITURE Luma Pro",
    brand: "VITURE",
    price: "$499 list, often less",
    bestFor: "Best if you're short-sighted",
    tagline: "Focus dials for short-sighted players and a sharp 1200p picture.",
    specs: {
      resolution: "1920 × 1200 per eye",
      refresh: "120Hz",
      brightness: "Up to 1,000 nits",
      fov: "52°",
      weight: "79 g regular / 81 g large",
      tracking: "3DoF through the SpaceWalker app",
      audio: "HARMAN",
    },
    pros: [
      "Built-in myopia adjustment, to about -4.0D",
      "1200p sharpness",
      "About 10 g lighter than the Beast",
    ],
    cons: [
      "Tracking needs VITURE's app, so it won't pin the screen from a console",
      "Narrower and dimmer than the Beast",
    ],
    verdict:
      "The dials are the reason to buy it: many short-sighted players can skip prescription inserts. They don't correct astigmatism. If you don't need them, compare its sale price with the Beast's first.",
    conflicts: "Sources give the dial range as -4.0D or -5.0D. Check it against your prescription.",
    sources: [
      { label: "VR & AR Wiki: Luma Pro", url: "https://vrarwiki.com/wiki/Viture_Luma_Pro" },
      { label: "The Virtual Reviewer: Luma Pro", url: "https://thevirtualreviewer.com/vr-guides/viture-luma-pro/" },
    ],
  },
  {
    slug: "xreal-one-pro",
    name: "XREAL One Pro",
    brand: "XREAL",
    price: "$599 list, seen at $489",
    bestFor: "Worth it on sale",
    tagline: "Last year's flagship: wide view and a steady pinned screen, but dimmer.",
    specs: {
      resolution: "1920 × 1080 per eye",
      refresh: "120Hz",
      brightness: "Up to 700 nits",
      fov: "57°",
      weight: "87 g",
      tracking: "3DoF, built in (X1 chip)",
      audio: "Sound by Bose",
    },
    pros: [
      "Same 57° view and X1 chip as the newer 1 Pro+",
      "Well reviewed, with a long track record",
    ],
    cons: ["At list price it costs the same as the brighter 1 Pro+"],
    verdict:
      "Still a very good pair, but the 1 Pro+ took its place at $599. Buy this one only at a real discount.",
    sources: [
      { label: "The Near Eye: One vs One Pro", url: "https://theneareye.com/blog/xreal-one-vs-xreal-one-pro" },
      { label: "The Virtual Reviewer: every XREAL model", url: "https://thevirtualreviewer.com/vr-guides/xreal-glasses/" },
    ],
  },
  {
    slug: "xreal-one",
    name: "XREAL One",
    brand: "XREAL",
    price: "$399 (launched at $499)",
    bestFor: "Cheapest with built-in tracking",
    tagline: "The X1 chip's pinned screen at the lowest price here.",
    specs: {
      resolution: "1920 × 1080 per eye",
      refresh: "120Hz",
      brightness: "Up to 600 nits",
      fov: "50°",
      weight: "82–84 g",
      tracking: "3DoF, built in (X1 chip)",
    },
    pros: ["Built-in tracking for about $400", "120Hz"],
    cons: ["Dimmest panels here, tied with Rokid", "Noticeably narrower than the Pro models"],
    verdict:
      "Pick this over the RayNeo if a screen that stays put matters more to you than brightness and HDR.",
    conflicts: "Weight is listed as 82 g or 84 g depending on the source.",
    sources: [
      { label: "The Near Eye: One vs One Pro", url: "https://theneareye.com/blog/xreal-one-vs-xreal-one-pro" },
      { label: "ARCompare: One vs One Pro", url: "https://www.arcompare.com/compare/xreal-one-vs-xreal-one-pro/" },
    ],
  },
  {
    slug: "rokid-ar-lite",
    name: "Rokid AR Lite",
    brand: "Rokid",
    price: "About $400–$600 with Station 2",
    bestFor: "Films first, games second",
    tagline: "A 2024 bundle of Max 2 glasses and a pocket Android computer.",
    specs: {
      resolution: "Reported as 1080p or 1200p per eye",
      refresh: "Reported as 60, 90 or 120Hz",
      brightness: "Up to 600 nits",
      fov: "50°",
      weight: "75 g (glasses only)",
      tracking: "3DoF with the Station 2",
    },
    pros: [
      "Includes its own Android device, so streaming and cloud gaming don't need your phone",
      "The lightest glasses here",
    ],
    cons: ["Older hardware than everything else here", "Dimmest panels, tied with the XREAL One"],
    verdict:
      "Interesting if you want one self-contained kit for films and some cloud gaming. For gaming alone, the newer pairs above are better value.",
    conflicts:
      "Published specs disagree on resolution, refresh rate and price. Confirm all three with the seller.",
    sources: [
      { label: "AppleInsider: Rokid Max 2 review", url: "https://appleinsider.com/articles/24/11/28/rokid-max-2-ar-glasses-review-hardwire-shines-software-needs-polish" },
      { label: "VR & AR Wiki: Rokid Max 2", url: "https://vrarwiki.com/wiki/Rokid_Max_2" },
      { label: "Tom's Guide review", url: "https://tomsguide.com/computing/smart-glasses/rokid-ar-lite-ar-glasses-review" },
    ],
  },
];

export function glassesBySlug(slug: string): Glasses | undefined {
  return GLASSES.find((g) => g.slug === slug);
}
