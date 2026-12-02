# Garden Easy Nursery — Website

Static storefront website for **Garden Easy Nursery** (Wanowrie, Pune), built with Node.js, React, and Vite, ready for **GitHub Pages** deployment and direct **WhatsApp** ordering.

## Customizing Your Store Details

Edit [`src/data/nurseryData.js`](src/data/nurseryData.js) and update `SITE_CONFIG`:
- `whatsappNumber`: Your business WhatsApp number with country code (e.g. `919822012345`, no `+` or spaces)
- `displayPhone`: Formatted phone number displayed on the site
- `addressLine1` & `addressLine2`: Your exact Wanowrie, Pune shop address
- `googleMapsUrl` & `googleMapsEmbedUrl`: Your Google Business Profile / Maps pin link
- `socials`: Your Facebook, Instagram, and Google Business URLs

## Local Development & Build

```bash
npm install
npm run dev      # Local preview server
npm run build    # Produces static files in dist/
npm run preview  # Preview the production dist/ build locally
```

## Deploying to GitHub Pages

1. Initialize a Git repository inside the `Website/` folder and push it to GitHub (`main` branch):
   ```bash
   git init
   git add .
   git commit -m "Initial Garden Easy Nursery website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. On GitHub, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. The included workflow in `.github/workflows/deploy.yml` will automatically build `dist/` and publish your site to `https://<your-username>.github.io/<your-repo>/`.

Because `vite.config.js` uses `base: './'`, all images and assets work cleanly regardless of your repository name.
