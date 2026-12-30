import type { Source } from "@/data/glasses";

export type Guide = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  minutes: number;
  body: string; // markdown
  sources?: Source[];
};

export const GUIDES: Guide[] = [
  {
    slug: "gaming-on-smart-glasses-2026",
    title: "Gaming on smart glasses: what it actually is (and isn't)",
    category: "Start here",
    summary: "They're a private big screen you wear, not AR. Here's what that means before you spend $300 to $850.",
    minutes: 3,
    body: `Display glasses like XREAL, VITURE, RayNeo and Rokid are **wearable monitors**. Two small OLED panels show one large virtual screen in front of you. Your console, handheld or phone does all the work.

## What you get

- A large private screen from a pair of glasses weighing about 75 to 90 grams
- One USB-C cable that carries picture, sound and power. The glasses have no battery of their own
- Speakers in the arms, so you can still hear the room
- On most current models, 120Hz

## What you don't get

- **Not AR games.** Nothing sits on your coffee table. You are playing normal games on a bigger screen.
- **Not wireless.** You are always tethered to the device that runs the game.
- **Not a cinema in sunlight.** Every pair here works best indoors.

## The one question to answer first

**Does your device send video over USB-C?** The feature is called DisplayPort Alt Mode.

| Device | Direct cable? |
|---|---|
| Steam Deck, ROG Ally | Yes |
| iPhone 15 and later | Yes on most models; check your exact one |
| Android phones | Many flagships, few budget models |
| Switch, Switch 2 | No, needs a dock ([guide](/guides/switch-on-smart-glasses)) |
| PS5, Xbox, desktop PC | No, needs an HDMI dock or adapter |

## Try before you commit

Comfort, focus and motion sickness vary a lot between people, and no spec sheet predicts them. Buy from somewhere with an easy return policy, and use the glasses for a full session in the first week.`,
  },
  {
    slug: "steam-deck-ar-glasses-setup",
    title: "Steam Deck + smart glasses: setup guide",
    category: "Setup",
    summary: "The easiest pairing there is: one cable, a few settings, and fixes for the usual problems.",
    minutes: 3,
    body: `The Steam Deck sends video over USB-C, so any pair in [our comparison](/glasses) connects with its own cable. No dock needed.

## First-time setup

1. Update the glasses' firmware first, using the maker's app or website. Some features, including 120Hz on the VITURE Beast, arrived in updates.
2. Wake the Deck, then plug the glasses into its USB-C port. In Gaming Mode the picture moves to the glasses.
3. Open **Settings → Display** and check the resolution and refresh rate.
4. In each game, set the resolution yourself if it still looks soft. Many games keep the Deck's 1280 × 800 until you change it.

## Power

The glasses run off the Deck's battery, and its only USB-C port is taken. For long sessions, use a hub or adapter that passes power through **and** carries video. Check that it lists DisplayPort output on USB-C, because many hubs only offer HDMI.

## Pinned or following?

- **Pinned** keeps the screen in one place while you move your head. It suits a sofa or desk. It needs 3DoF tracking.
- **Following** keeps the screen in front of your eyes. It suits trains and planes, where a pinned screen drifts as the vehicle turns.

## Troubleshooting

| Symptom | Try this |
|---|---|
| No picture | Use the cable that came with the glasses. Many USB-C cables only charge |
| Flicker | Lower the refresh rate, then try another cable |
| Sound still from the Deck | Settings → Audio → choose the glasses as output |
| Pinned screen drifts | Recentre it, and redo calibration on a still surface |
| Edges blurry | Try the other nose pads, and adjust the lens spacing if your pair has it |`,
  },
  {
    slug: "switch-on-smart-glasses",
    title: "Nintendo Switch and Switch 2 on smart glasses: what works",
    category: "Setup",
    summary: "Neither console works with a plain cable. Choose the dock first, then the glasses.",
    minutes: 3,
    body: `Plug glasses straight into a Switch or Switch 2 and nothing happens. Both only send video when they believe they are docked, so you need a dock in between.

## Switch 2

The best-documented route is **VITURE's Pro Mobile Dock**, which gained Switch 2 support in a firmware update.

- **VITURE glasses** are the straightforward match.
- **XREAL One models** have been reported working through the same dock, once both the dock and the glasses are updated.
- **RayNeo** sells its own JoyDock. Switch 2 support reportedly needs a separate bracket and a firmware update from a PC.

XREAL's own Switch adapter, the Neo, was put on hold, so don't wait for it.

## Original Switch

The same docks work, and there are more third-party options. Look for one that names both the Switch and USB-C display glasses.

## Before you buy

1. **Choose the dock first.** It decides which glasses are safe to buy.
2. **Update everything**: console, dock and glasses. Most reported problems are old firmware.
3. **Check for updates again** after any Switch 2 system update. Third-party docks have stopped working after console updates before.
4. **Buy somewhere with easy returns.** This is the least predictable pairing on this site.`,
    sources: [
      { label: "Tom's Guide: playing Switch 2 with AR glasses", url: "https://www.tomsguide.com/gaming/nintendo/i-played-the-switch-2-with-ar-glasses-heres-what-its-like-to-race-mario-kart-world-on-a-135-inch-screen-in-front-of-your-face" },
      { label: "Tom's Guide: XREAL Neo put on hold", url: "https://www.tomsguide.com/computing/smart-glasses/xreal-axes-its-nintendo-switch-glasses-adapter-indefinitely-so-ive-tested-the-best-alternative-you-should-use-instead" },
      { label: "VITURE: Switch 2 setup", url: "https://www.viture.com/blog/ultimate-ar-xr-glasses-setup-nintendo-switch-2-gaming-2026" },
      { label: "The Smart Glasses Guide: Switch 2", url: "https://thesmartglassesguide.com/a/best-ar-glasses-for-nintendo-switch-2.html" },
    ],
  },
  {
    slug: "cloud-gaming-rig-glasses",
    title: "The pocket rig: phone + glasses + controller",
    category: "Setup",
    summary: "Stream Xbox, PC or PS5 games to a big private screen from a phone you may already own.",
    minutes: 3,
    body: `You need three things: a phone that sends video over USB-C, a Bluetooth controller, and glasses.

## Pick a service

| Service | What it streams |
|---|---|
| Xbox Cloud Gaming | Games included with your Game Pass plan |
| GeForce NOW | PC games you already own on supported stores |
| PS Remote Play | Your own PS5, from home |
| Steam Link | Your own gaming PC |

## Setup

1. Pair the controller with the phone.
2. Plug the glasses into the phone.
3. Open the service's app and turn the phone sideways.
4. Set the phone's screen to its dimmest and keep it on. Most apps stop when the phone locks.

## What to expect

- **Your connection matters more than your glasses.** Home Wi-Fi on 5GHz or better is the best case. Hotel and train Wi-Fi often isn't good enough.
- **Slower games forgive lag.** Strategy, role-playing and adventure games hold up well. Competitive shooters suffer first.
- **The phone's battery drains quickly**, because it streams, decodes and powers the glasses. An adapter with power pass-through helps on longer sessions.
- **Streaming uses a lot of mobile data.** Check your plan before you play away from Wi-Fi.`,
  },
  {
    slug: "how-to-choose-gaming-glasses",
    title: "How to choose: the six things that matter",
    category: "Buying",
    summary: "Connection, tracking, width, brightness, fit and refresh rate, in the order we'd check them.",
    minutes: 4,
    body: `## 1. Will it connect to what you play on?

Check this first, because nothing else matters if the answer is no. Handhelds and many phones connect directly. A Switch needs a specific dock. Consoles and desktop PCs need an HDMI adapter, or the dock that comes with the ROG XREAL R1.

## 2. Tracking

- **Built in** (VITURE Beast, the XREAL models, ROG R1): the screen can stay pinned, whatever you plug in.
- **Through an app or extra box** (VITURE Luma Pro, Rokid): works only with supported devices.
- **None** (RayNeo Air 4 Pro): the screen moves with your head. Fine for travel, less relaxing at a desk.

## 3. Field of view

This decides how large the screen feels. This list runs from about 46° to 58°. Wider is more immersive, but the edges are harder to keep sharp, and fit matters more.

Ignore claims like "200-inch screen". They depend on an imaginary distance that each brand picks for itself.

## 4. Brightness

Brands quote peak or "perceived" figures, so compare them loosely. Around 600 nits is fine indoors. The 1,000-plus pairs cope better with bright rooms and HDR.

## 5. Fit and eyesight

Weight runs from 75 to 91 grams, and balance on your nose matters as much as the number. If you wear glasses, you need prescription inserts, or a pair with focus dials like the VITURE Luma Pro. Dials only correct short sight, not astigmatism.

## 6. Refresh rate

120Hz is standard. The ROG R1's 240Hz mode lowers the resolution to get there, so treat it as a niche feature.

## Quick picks

- **Steam Deck or ROG Ally** → [VITURE Beast](/glasses/viture-beast)
- **A steady pinned screen** → [XREAL 1 Pro+](/glasses/xreal-1-pro-plus)
- **Just want to try it** → [RayNeo Air 4 Pro](/glasses/rayneo-air-4-pro)
- **PS5, Xbox or desktop PC** → [ROG XREAL R1](/glasses/rog-xreal-r1)
- **Switch 2** → [read this first](/guides/switch-on-smart-glasses)
- **Short-sighted** → [VITURE Luma Pro](/glasses/viture-luma-pro)`,
  },
];

export function guideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
