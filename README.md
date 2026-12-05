# Cozy Noodles & Rice website concept

A concept redesign for Cozy Noodles & Rice, 3456 N. Sheffield Ave., Chicago. Built by Jason Kemp as a pitch.

This is not the restaurant's live site. Nothing here books, orders or charges. The page tells search engines not to index it.

## What it shows

- A phone-first site with Call, Order and Directions always at the bottom of the screen.
- The full menu as text, with names and prices copied from Cozy's own ordering page on December 2, 2026.
- An order tray: add dishes, choose pickup or delivery, send. In this concept the request is saved in the browser only.
- A group table request, a catering link, the story, and a visit page with hours and a contact form.
- A demo staff inbox at `#/admin`. It is not linked in the navigation.
- An "About this concept" panel with the audit of the current site, what changed, a launch plan and questions for the owner.

## Folder map

```
index.html      All pages. Each page is a <section data-route="...">.
css/site.css    All styles. Colors and fonts are set at the top.
js/data.js      Hours, phone, links, the pickup deal and the whole menu. Edit this first.
js/site.js      Routing, menu rendering, order tray, demo forms, staff inbox, About panel.
img/            Photos and the two "before" screenshots, all webp.
.nojekyll       Empty file so GitHub Pages serves the folder as is.
README.md       This file.
```

No build step and no framework. Open `index.html` in a browser, or serve the folder with any static server.

## How to edit

**Hours.** In `js/data.js`, change `hours`. `open` and `close` are minutes from midnight, so 11:00 AM is `11 * 60` and 8:45 PM is `20 * 60 + 45`. Update `openLabel` and `closeLabel` to match. The hours also appear as plain text in `index.html` (home, visit, footer). Search for `8:45 PM` and update each one.

**Phone, address, email.** Search `index.html` for `773.327.0100` and `tel:+17733270100`.

**Links.** Ordering, directions, catering, app and social links are in `js/data.js` under `links`, and written out in `index.html`. Search for `foodbooking.com`, `ezcater.com`, `facebook.com`, `instagram.com`.

**Menu.** In `js/data.js`, each dish is one line: `["Name", "Short description", price, "tags"]`. Tags are optional: `loved`, `new`, `spicy`. Add, remove or reorder lines and reload.

**Pickup deal.** `pickupDeal` in `js/data.js` drives the hint in the order tray. Set it to `null` to turn it off.

## Photos to replace before launch

Every photo in `img/` came from the restaurant's current public site, cozychicago.com, and is here for the concept preview only. Some carry a photographer's watermark. Replace each one with an owner-supplied photo, or get written permission, before launch.

| File | Shows | Action |
| --- | --- | --- |
| `img/wall.webp` | "Cozy (heart) You" letters on brick under the bobblehead shelves | replace with owner-supplied photo before launch |
| `img/plate-noodles.webp` | Wide rice noodles with broccoli | replace with owner-supplied photo before launch |
| `img/plate-appetizer.webp` | Fried cakes with dipping sauce | replace with owner-supplied photo before launch |
| `img/plate-special.webp` | Noodles in red sauce with lime | replace with owner-supplied photo before launch |
| `img/plate-salad.webp` | Tofu salad | replace with owner-supplied photo before launch |
| `img/plate-curry.webp` | Curry in a steel pan | replace with owner-supplied photo before launch |
| `img/plate-entree.webp` | Fried shrimp | replace with owner-supplied photo before launch |
| `img/plate-ramen.webp` | Ramen with barbecue pork | replace with owner-supplied photo before launch |
| `img/before-desktop.webp` | Screenshot of the current site, laptop width | remove with the About panel before launch |
| `img/before-mobile.webp` | Screenshot of the current site, phone width | remove with the About panel before launch |

The current photos are small (about 660 pixels wide). New photos should be at least 1600 pixels wide, saved as webp, with alt text written for each.

The restaurant's logo was not copied. The name is set in type.

## Facts to confirm with the owner

Everything on the site was seen on cozychicago.com, Cozy's ordering page or the Choose Chicago listing on December 2, 2026. Before launch, confirm:

- Hours: open daily, 11 AM to 8:45 PM.
- Menu names and prices. Two dishes showed two prices on the ordering page: I Love You Noodles ($14.95 and $15.95) and Tonkatsu Dumpling Ramen ($15.95 and $16.25).
- The pickup deal: free baby egg rolls at $45. A second deal (free chicken fried rice at $69) and the LOVECOZY code were left off.
- Delivery area and the weekday lunch delivery hours.
- Parking, BYOB and cards accepted.
- The story dates: 2003 opening, 2019 candied peanuts, 2024 marathon, 2025 seventh-inning stretch, May 18, 2026 first pitch, 2026 Thai Select award.
- Permission to quote the customer note and to mention the 2003 Tribune and Reader coverage.
- The app, ezCater, Facebook and Instagram links were copied from the current homepage and not all could be opened during the build.

## Put it on GitHub Pages

1. Create a new public repository on GitHub, for example `cozy-noodles-rice`.
2. Push this folder to the `main` branch.
3. In the repository, open Settings, then Pages. Under "Build and deployment", choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
4. Keep the empty `.nojekyll` file in the root. If it is missing, add it: `touch .nojekyll`.
5. The site appears at `https://<account>.github.io/cozy-noodles-rice/` after a minute or two. All paths are relative and routing uses the hash, so no server rules are needed.

## Launch checklist

- [ ] Owner has approved copy, menu, prices, photos and the story.
- [ ] Remove the concept note, the About panel and both "before" screenshots.
- [ ] Remove `<meta name="robots" content="noindex, nofollow">` and write a real page title and description.
- [ ] Add LocalBusiness (Restaurant) schema with name, address, phone, hours, menu link and ordering link.
- [ ] Wire the Order button to the restaurant's ordering account, or send pickup tickets to the kitchen. Remove the word "demo" only after a real test order.
- [ ] Swap the demo forms for a real backend. The demo saves to the browser's localStorage. Production needs a database and a real staff login for `#/admin`. Jason has used Supabase auth for this.
- [ ] Point cozychicago.com at the new host with a working https certificate. Redirect the old menu addresses.
- [ ] Test on an iPhone and an Android phone: call link, directions link, order flow, forms.
- [ ] Check color contrast and keyboard access once the final photos are in.
