# Eric's Portfolio Website

Personal portfolio website hosted on GitHub Pages.

## Structure

```
index.html          — main page (hero, projects, publications, contact)
css/style.css       — all styles, dark/light theme tokens
js/main.js          — theme toggle, scroll effects
assets/             — images (add photo.jpg here for avatar)
```

## Deploying to GitHub Pages

1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Source: **Deploy from a branch** → branch `main`, folder `/ (root)`
4. Save — site will be live at `https://YOUR_GITHUB.github.io/Eric-s-website/`

## Customising content

All content lives in `index.html`. Look for the `<!-- Edit ... -->` comments.

| What | Where in index.html |
|------|---------------------|
| Name & title | `.hero-name`, `.hero-title` |
| Bio | `.hero-bio` |
| GitHub / email links | `.hero-links`, `#contact` |
| Add a project | Copy an `<article class="card">` block inside `#projects` |
| Add a paper | Copy an `<article class="pub">` block inside `#publications` |
| Profile photo | Put `photo.jpg` in `assets/`, then in CSS uncomment the avatar comment |
