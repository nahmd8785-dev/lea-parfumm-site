# LEA PARFUM — Vercel starter

Arabic RTL perfume finder for LEA PARFUM. No bottle/product images are included; the supplied LEA logo is used.

## Run locally
Open `index.html` in a browser, or run `npx serve .`.

## Deploy to Vercel
1. Create a GitHub repository and upload all files in this folder.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the repository.
4. Framework Preset: **Other**. Build Command: leave empty. Output Directory: `.`.
5. Deploy.

## Add stock products
Edit `inventory.js` and add products using the example object. Supported values:
- audience: `women`, `men`, `unisex`
- season: `summer`, `winter`, `all`
- time: `day`, `evening`, `night`, `any`
- occasion: `daily`, `work`, `events`, `outing`
- strength: `light`, `medium`, `strong`
- scents: any of `fresh`, `sweet`, `floral`, `woody`, `oriental`, `musky`
Set `inStock:false` to hide an item.

This starter is a front-end prototype. Inventory edits require updating `inventory.js` and redeploying. It does not yet include a password-protected admin panel, database, or WhatsApp ordering.
