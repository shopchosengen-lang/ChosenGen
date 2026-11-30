# ChosenGen website

A static storefront site: plain HTML, CSS and JS, with no build step. Everything that gets published is in `docs/`. It is hosted free on GitHub Pages at https://www.chosengen.shop.

## Pages
- `index.html`: home page with the Christmas hero, collections, the 25% charity section and the lookbook
- `shop.html`: all tees, with filters (`?c=christmas`, `?c=faith`)
- `product.html?id=...`: product page with gallery, size and quantity, add to bag, and WhatsApp/email enquiry buttons
- `about.html`: our story and founders
- `contact.html`: WhatsApp, email, Instagram, how to order, and an enquiry form

## How to edit
Open `docs/assets/app.js`:
- **CONFIG**: WhatsApp number, email, Instagram link
- **PRODUCTS**: name, colour, **price** (the prices are set to ₹649), description, verse and images
- **SIZES**: the list of sizes

To add a tee, put its photos in `docs/img/<folder>/1.jpg, 2.jpg …`, then add an entry to `PRODUCTS`.

## Payments
There is no payment gateway. "Add to Bag", "Enquire on WhatsApp" and "Enquire by Email" open a message that already has the tee, size, quantity and total filled in. A gateway such as Razorpay can be added later.

## Run locally
```
python -m http.server 5173 --directory docs
```

## Publish
GitHub Pages serves the `docs/` folder on the `main` branch. To update the live site, commit and push to `main`, and it goes live in about a minute.
`docs/CNAME` holds the custom domain (www.chosengen.shop). Don't delete it.
`raw/` holds the original full-size Drive downloads. It isn't in git and isn't needed online.

## WhatsApp catalogue
`docs/catalog.csv` is a product feed for Meta Commerce Manager. It is live at https://www.chosengen.shop/catalog.csv. Commerce Manager can fetch it on a schedule, and the WhatsApp Business catalogue then updates from it. To rebuild it after editing PRODUCTS, ask Claude, or update the rows by hand.
