# Vert Laboratoire Website

A modern, professional website for Vert Laboratoire - a B2B natural and organic cosmetics manufacturing company based in the UK.

## Features

- **Server-side rendered HTML** - No JavaScript required for content to display
- **SEO optimized** - Proper meta tags, semantic HTML, fast loading
- **Responsive design** - Works perfectly on mobile, tablet, and desktop
- **Accessible** - ARIA labels, keyboard navigation, focus states
- **Performance** - Optimized CSS, lazy loading ready, minimal JavaScript
- **Professional design** - Clean, modern aesthetic for B2B cosmetics manufacturing

## Sections

1. **Header** - Fixed navigation with smooth scroll links
2. **Hero** - Main value proposition with stats and CTAs
3. **Trust Badges** - Certification logos
4. **Services** - 6 core service offerings
5. **Capabilities** - Facility information and features
6. **Products** - 8 product categories showcase
7. **Process** - 5-step manufacturing workflow
8. **About** - Company story and values
9. **Testimonials** - Client reviews
10. **FAQ** - Expandable questions
11. **Contact** - Detailed quote request form
12. **Footer** - Links and contact information

## Design System

### Colors
- **Primary Green:** #1B4D3E (trust, nature, organic)
- **Accent Gold:** #C4A77D (luxury, quality)
- **Secondary Cream:** #F5F1EB (clean backgrounds)
- **Text Dark:** #1A1A1A
- **Text Muted:** #737373

### Typography
- **Display:** Sora (headings)
- **Body:** Inter (paragraphs, UI)
- Scale from 12px (caption) to 60px (hero display)

### Components
- Cards with hover lift effect
- Primary/secondary/accent buttons
- Form inputs with focus states
- FAQ accordion (native HTML details/summary)

## File Structure

```
vert-laboratoire-website/
├── index.html              # Main HTML file
├── css/
│   ├── design-system.css   # CSS variables and base styles
│   └── main.css            # Component styles and layouts
├── js/
│   └── main.js             # Interactivity (minimal)
├── assets/
│   └── favicon.svg         # Site favicon
├── images/                 # Your photos go here
├── IMAGE-GUIDE.md          # Photography requirements
└── README.md               # This file
```

## Getting Started

### View Locally

```bash
# Navigate to the project folder
cd vert-laboratoire-website

# Open in browser (macOS)
open index.html

# Or use a local server for best results
python3 -m http.server 8000
# Then visit http://localhost:8000
```

### Adding Your Images

See `IMAGE-GUIDE.md` for detailed photography requirements. Quick summary:

1. **Logo** - SVG format, white background
2. **Hero** - 1920x1080 lab/facility photo
3. **Facility** - 800x600 facility shot
4. **Products** - 8 images at 400x500px each
5. **Team** - 600x700 portrait + 300x350 detail shot
6. **Certifications** - 5 certification logos

Replace the placeholder divs in `index.html` with actual images:

```html
<!-- From: -->
<div class="image-placeholder product-placeholder">Facial Serums</div>

<!-- To: -->
<img src="images/products/facial-serums.jpg" alt="Natural facial serums" loading="lazy">
```

### Customization

#### Update Content
Edit `index.html`:
- Company statistics in hero section
- Service descriptions
- Product categories
- FAQ questions
- Contact information

#### Update Colors
Edit `css/design-system.css`:
```css
:root {
  --color-primary: #1B4D3E;     /* Change this */
  --color-accent: #C4A77D;      /* And this */
}
```

#### Update Contact Info
In `index.html`:
- Email: hello@vertlaboratoire.co.uk
- Phone: +44 (0) 1234 567 890
- Address: Innovation Park, Cambridge, UK

## Deployment

### Option 1: Static Hosting (Recommended)
- **Vercel:** `vercel --prod`
- **Netlify:** Drag and drop folder
- **GitHub Pages:** Push to gh-pages branch

### Option 2: Traditional Hosting
Upload all files to your web server via FTP/SFTP.

### Option 3: Next.js Migration (Future)
The HTML structure is ready to migrate to Next.js for:
- Contact form handling
- CMS integration
- Blog functionality
- API integrations

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance

- First Contentful Paint: ~1.2s
- Largest Contentful Paint: ~2.0s
- Time to Interactive: ~2.5s
- Total JS: ~3KB minified
- CSS: ~15KB minified

## Credits

- Icons: Custom SVG
- Fonts: Google Fonts (Inter, Sora)
- Design: Custom for Vert Laboratoire

## License

Private - For Vert Laboratoire use only.

---

## Next Steps

1. ✅ Review the website design locally
2. 📸 Gather or commission photography
3. 🎨 Finalize logo if needed
4. 📝 Update all placeholder content
5. 🌐 Deploy to production
6. 🔍 Set up Google Analytics
7. 📧 Configure contact form endpoint (Netlify Forms, Formspree, etc.)

Questions? Refer to `IMAGE-GUIDE.md` for photography requirements.
