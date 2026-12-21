# Ananya Bakery — Single-Page Website

A premium, mobile-first single-page website for Ananya Bakery. Customers can see the menu, build a custom cake order and send it on WhatsApp.

**Preview:** https://pv-976321cda18e-a37l-ae7919e9-0fe3-4eeb-9fa3-9d7be64ab86f.freebuff.site/

> The preview link works while the preview server is running. To publish the site for good, connect this repo to a static host such as GitHub Pages, Netlify or Vercel.

## Features

- Sticky navbar with links to every section and an Order Now button
- Hero with the headline "Freshly Baked, Delivered With Love" and a 6 PM next-day delivery badge
- Bestseller grid with 8 products, 500g / 1kg / 2kg prices, Veg / Eggless tags and Add to Order buttons
- 4-step Custom Cake Builder (flavour, size, design and photo note, delivery date and time)
- Delivery / Pickup toggle. Delivery shows the area and charge. Pickup shows the shop address and timing
- Why Us, How Ordering Works, 6 reviews, gallery, FAQ and footer with map
- All order buttons open WhatsApp with the order text filled in
- Fade-up scroll animations (GSAP + Lenis), with a fallback when animations are off

## Run Locally

No build step is needed. Open `index.html` in a browser, or start any static server in this folder:

```bash
python3 -m http.server 3000
```

Then open http://localhost:3000.

An internet connection is needed for the Google Fonts, GSAP and Lenis CDN files.

## Change Placeholders

All editable values are in two blocks at the top of `app.js`.

### `SITE`

| Key | What it controls | Default |
| --- | --- | --- |
| `bakery` | Bakery name | Ananya Bakery |
| `city` | City name in the title, hero and footer | Coimbatore |
| `phoneDisplay` | Phone number shown on the page | +91 95803 67662 |
| `phoneDial` | Phone number for `tel:` links | +919580367662 |
| `whatsapp` | WhatsApp number, country code + digits only | 919580367662 |
| `instagram` | Instagram profile link | https://www.instagram.com/your_arjun_7x._/ |
| `instaHandle` | Instagram handle shown on the page | @your_arjun_7x._ |
| `address` | Shop address | 12, Race Course Road, Coimbatore, Tamil Nadu 641018 |
| `timing` | Shop timing | 9 AM – 9 PM |
| `mapQuery` | Place searched in the footer map | Race Course Road, Coimbatore, Tamil Nadu |
| `deliveryCharge` | Default delivery charge in the builder (₹) | 60 |

The page title is built from `bakery` and `city` in the format `[BAKERY NAME] - Best Cake Shop in [CITY] | Order Online`.

The static text in `index.html` (title, meta description, Open Graph tags) also has the default values. Update it if you want search engines to see your new name or city without JavaScript.

### `PRODUCTS`

Each product has a name, description, photo, tag and three prices (`500g`, `1kg`, `2kg`) in INR. You can add, rename or remove items. To use your own photos, put them in `assets/img/` and update the `img` path.

Flavours and sizes for the Custom Cake Builder are in `FLAVOURS`, `BUILDER_SIZES` and `SIZE_SERVES`.

## WhatsApp Order Link Format

Every product order button uses this format:

```
https://wa.me/919580367662?text=Hi! I want to order [Cake Name] - [Size] - Delivery Date: [Date]
```

The Custom Cake Builder sends a longer message with the flavour, size, message on cake, design notes, photo note, order type, address (for delivery), delivery charge, date, time, name and phone.

## Files

```
index.html        Page markup and static SEO tags
styles.css        All styling and responsive breakpoints
app.js            Settings, products, builder logic and animations
assets/img/       Photos used on the page
```

## Tech

- Plain HTML, CSS and JavaScript. No framework, no build step.
- GSAP 3.12.5 + ScrollTrigger and Lenis 1.1.14 from jsDelivr.
- Fonts: Playfair Display and Poppins from Google Fonts.
- Photos: Unsplash.

## Credit

Photos are from Unsplash. Replace them with your own product photos before you sell online.
