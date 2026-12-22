# Spotto

**Discover it. Love it. Shop it.**

Spotto is a fictional social commerce platform, designed and built as a portfolio concept by Compass Digital. "Spotto!" is what you shout when you see something first. A product on Spotto starts as a spot on someone's photo, and you tap it to find out what it is.

Every product, price, creator, message and number is invented. There is no checkout, no account and no live broadcast.

## Design direction

Social culture, digital playground.

| | |
| --- | --- |
| Signature | The spot. It is the product hotspot, the two eyes in the logo that follow your cursor, and the round tile every product sits on |
| Colour | Cobalt `#2340ff`, lime `#ccff33`, coral `#ff6a47`, pink `#ffb9df`, haze `#e5e8ff`, paper `#faf8f2`, ink `#17161c` |
| Type | Anybody (variable width, display) and Onest (text), both self-hosted |
| Imagery | Real photographs, with products cut out as die-cut stickers |

## What works

- Feed with For you, Following and category tabs, hashtag filters, spot toggle, likes, comments, a poll and load more. For you reorders itself from what you like, save and bag
- Quick view with options, bag with quantities, wishlist, creator storefronts, follow and unfollow
- Loop player with swipe, arrow keys and pause
- Shop the look with linked hotspots and add the whole look
- Sticker wall with category, price and sort controls
- Simulated live room with scripted chat, rotating pinned product and reminders
- Storefront builder, newsletter validation and search (press `/`)

State is kept in `localStorage` under `spotto-v1`. Profile, then Reset demo, clears it.

## Structure

```
index.html     page, dialogs, SVG icons, metadata
style.css      all styles; breakpoints at 1180, 900 and 640px
script.js      demo data at the top, then one block per section
assets/cut     product stickers
assets/img     photographs (560 and 1120px), avatars (a-), product crops (p-)
assets/fonts   variable fonts
vercel.json    cache and security headers
```

No framework, no build step and no runtime dependencies.

## Run it

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

Photo sources are listed in [CREDITS.md](CREDITS.md).
