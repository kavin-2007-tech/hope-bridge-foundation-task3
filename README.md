# HopeBridge Foundation — Official Website

A modern, responsive, and accessible website for **HopeBridge Foundation**, a non-profit organization dedicated to community empowerment through education, healthcare, food distribution, and environmental sustainability.

## Features

- **Premium Blue, White & Green Theme**: Clean visual hierarchy designed for trust, clarity, and warmth.
- **Full-Width Hero & Impact Metrics**: Welcome banner with animated impact counters (`25,000+` lives impacted, `140+` projects, `48` partner centers, `18,500+` trees planted).
- **7 Complete Sections**:
  1. **Home**: Hero banner and live impact metrics.
  2. **About Us**: Organization overview, Mission & Vision cards, and Core Values.
  3. **Our Services**: Education, Healthcare, Food Distribution, and Environmental Support.
  4. **Our Projects**: Interactive category filtering and a detailed Project Milestones modal.
  5. **Gallery**: Responsive photo grid with an interactive keyboard-accessible Lightbox.
  6. **Donate**: Impact tier selector, pledge generator, and one-click copyable bank/check details (no paid payment gateway required).
  7. **Contact Us**: Validated contact form, headquarters details, and volunteer information.
- **Zero Paid Dependencies**: Built purely with clean HTML5, CSS3, and Vanilla JavaScript.

## Project Structure

```text
├── index.html          # Main landing page
├── 404.html            # Custom GitHub Pages 404 fallback
├── .nojekyll           # Ensures clean static serving on GitHub Pages
├── README.md           # Documentation & deployment guide
├── css/
│   └── styles.css      # Responsive design system & animations
├── js/
│   └── main.js         # Navigation, filters, modals, lightbox & forms
└── assets/
    └── images/         # Local photography assets
```

## Deploying on GitHub Pages

1. Create a new repository on GitHub (e.g., `hopebridge-foundation`).
2. Push all files from this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: HopeBridge Foundation website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/hopebridge-foundation.git
   git push -u origin main
   ```
3. In your GitHub repository, go to **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
5. Your site will be live at `https://<your-username>.github.io/hopebridge-foundation/`.
