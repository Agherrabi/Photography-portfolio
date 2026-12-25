PORTFOLIO IMAGE FOLDERS
=======================
Each portfolio tab reads its images from the matching folder below:

- Presentation         -> assets/images/portfolio/presentation/
- Pictures Fashion     -> assets/images/portfolio/pictures-fashion/
- Picture Event        -> assets/images/portfolio/picture-event/
- Picture Traveling    -> assets/images/portfolio/picture-traveling/
- Pictures wedding     -> assets/images/portfolio/pictures-wedding/
- Product Photos       -> assets/images/portfolio/product-photos/
- Pictures Real estate -> assets/images/portfolio/pictures-real-estate/
- Design               -> assets/images/portfolio/design/
- Restaurant           -> assets/images/portfolio/restaurant/
- Web désigne          -> assets/images/portfolio/web-design/
- Vidéaste             -> assets/images/portfolio/videaste/

HOW TO ADD A NEW IMAGE
1. Put your image file inside the matching folder above.
2. Add a matching entry to `window.PORTFOLIO_ITEMS` in `assets/js/data.js`
   (using the tab's `id` and the image path `assets/images/portfolio/<folder>/<filename>`).
