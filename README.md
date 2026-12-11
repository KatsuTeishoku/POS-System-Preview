# POS System Template: Interactive Demo

![Walkthrough of the POS demo: scanning products, a manager-approved discount, cash payment and receipt, the sales dashboard, transaction history, subscription states, and light mode](preview.gif)

An interactive preview of a point-of-sale system for small to large retail stores. It runs entirely in your browser on sample data.

> This is a stand-alone front-end simulation for demonstration. The production system (server, database, licensing) is private and is not included here.

## Try it

Open `index.html` through any static web server. For example, from this folder:

```bash
py -m http.server 8000      # or: python3 -m http.server 8000
```

Then go to http://localhost:8000/.

To host it on **GitHub Pages**, go to **Settings → Pages**, choose **Deploy from a branch**, and select the branch with `/ (root)`.

## What you can do

- **Sell:** scan or search products (try `SKU-0005` and Enter), build a cart, apply a discount (above 10% needs the demo manager PIN `1234`), and pay by cash, GCash, Maya or card to get a receipt.
- **Dashboard:** today's sales, a 7-day sales chart with hover details and a table view, top products, and low-stock alerts.
- **Transactions:** filter the history, open a receipt, void a sale with a manager PIN and reason, and export to CSV.
- **Products:** adjust stock with a reason; every change is logged.
- **Audit log:** every sensitive action, such as voids, approved discounts and stock changes.
- **Roles:** switch between Manager and Cashier with **View as**; cashiers can't open manager pages.
- **Subscription states:** switch between Active, Overdue, Read-only and Suspended to see the banners and lock screen a store sees if the subscription lapses. Data export stays available and nothing is deleted.
- **Light and dark mode**, dark by default.

Product icons are colored by category, and the category filter chips show the matching color.

## Privacy

- No server and no accounts. Every product, sale and user is made-up sample data generated in the browser.
- A Content-Security-Policy blocks all network requests, so nothing you do is sent anywhere.
- Your changes are kept in your browser's `localStorage`. **Reset demo** clears them.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page shell and the demo bar |
| `pos-demo.css` | Styles, light/dark colors and category colors |
| `pos-demo.js` | Sample data and all demo behavior |
| `theme-init.js` | Applies the saved light/dark choice before the page draws |
| `preview.gif` | The animated preview above |
