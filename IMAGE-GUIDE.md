# Vert Laboratoire Website - Image Requirements

This guide outlines all the images needed to complete your website. Each placeholder in the HTML/CSS has specific dimensions and recommendations.

---

## 1. Logo

**File:** `images/logo.svg` or `images/logo.png`
**Recommended:** SVG for scalability
**Size:** 200px width minimum
**Format:** SVG, PNG (transparent), or WebP

**Design Notes:**
- Clean, modern logo that works on white backgrounds
- Should include icon + wordmark "Vert Laboratoire"
- Colors: Can use the brand green (#1B4D3E) or neutral
- Consider a dark version for the footer

---

## 2. Hero Background Image

**File:** `images/hero-lab.jpg`
**Dimensions:** 1920 x 1080px (16:9)
**Format:** JPG (high quality), WebP
**Style:** Professional laboratory or facility shot

**Content Ideas:**
- Clean, modern laboratory interior
- Scientist working with natural ingredients
- Close-up of organic botanicals
- Laboratory equipment with soft lighting
- **Important:** Needs space on the left for text overlay

**Photography Tips:**
- Wide aperture (f/2.8 - f/4) for depth
- Natural or soft studio lighting
- Greens, whites, and warm tones to match brand
- High contrast for text readability

---

## 3. Facility/Lab Image (Capabilities Section)

**File:** `images/facility.jpg`
**Dimensions:** 800 x 600px (4:3)
**Format:** JPG, WebP

**Content Ideas:**
- Wide shot of your manufacturing floor
- Clean, organised production area
- Staff in lab coats working
- GMP-certified facility signage
- Equipment in pristine condition

---

## 4. Product Category Images (8 images)

**Folder:** `images/products/`
**Dimensions:** 400 x 500px (4:5 portrait)
**Format:** JPG or WebP
**Style:** Consistent lighting and background

### Required Images:
1. `facial-serums.jpg` - Dropper bottles, glass bottles
2. `moisturisers.jpg` - Jars, pumps, elegant packaging
3. `cleansers.jpg` - Bottles with pump/twist caps
4. `haircare.jpg` - Shampoo/conditioner bottles
5. `bodycare.jpg` - Body lotions, oils in bottles
6. `mens-care.jpg` - Masculine packaging designs
7. `sun-care.jpg` - SPF products, outdoor setting
8. `wellness.jpg` - Essential oils, aromatherapy

**Photography Style:**
- Clean white or light grey background
- Consistent lighting across all products
- Slight angle (not straight-on) for dimension
- Minimal shadows
- Professional product photography look

---

## 5. About Section Images

### Main Image
**File:** `images/team-main.jpg`
**Dimensions:** 600 x 700px (portrait)
**Content:** Team photo or founder portrait

### Secondary Image
**File:** `images/lab-secondary.jpg`
**Dimensions:** 300 x 350px
**Content:** Detail shot - hands working, ingredients, microscope, etc.

**Style:**
- Warm, approachable feel
- Professional but not sterile
- Shows expertise and care

---

## 6. Certification Logos (5 images)

**Folder:** `images/certifications/`
**Format:** SVG or PNG with transparency
**Size:** 150px width each

### Required:
1. `soil-association.svg` - Soil Association Organic
2. `cosmos.svg` - COSMOS Organic/Natural
3. `leaping-bunny.svg` - Cruelty-free certification
4. `vegan-society.svg` - Vegan certification
5. `gmp.svg` - GMP certification badge

**Notes:**
- These are typically provided by certification bodies
- Use official logos only
- Should work in single color (greyscale) if needed

---

## 7. Client/Brand Logos (3+ for testimonials)

**Folder:** `images/clients/`
**Format:** SVG or PNG with transparency
**Size:** 120px width

**Note:** Only use with permission. Alternatively, use initials or generic "Beauty Brand" placeholders.

---

## 8. Favicon (Already Created)

✅ `assets/favicon.svg` - Already created for you

---

## Photography Guidelines

### Color Palette
Match your photography to the brand colors:
- **Primary Green:** #1B4D3E (deep forest)
- **Accent Gold:** #C4A77D (warm beige/gold)
- **Background:** #F5F1EB (warm cream/white)

### Lighting
- Soft, diffused lighting
- Avoid harsh shadows
- Natural light works well for ingredient shots
- Professional studio lighting for products

### Composition
- Rule of thirds
- Leave space for text overlays
- Consistent angles across similar shots
- Clean, uncluttered backgrounds

### Image Optimization
Before adding images:
1. Resize to exact dimensions needed
2. Compress using tools like TinyPNG or Squoosh
3. Use WebP format when possible (better compression)
4. Keep total image weight under 500KB each

---

## File Structure

```
vert-laboratoire-website/
├── images/
│   ├── logo.svg
│   ├── logo-dark.svg (for footer)
│   ├── hero-lab.jpg
│   ├── facility.jpg
│   ├── team-main.jpg
│   ├── lab-secondary.jpg
│   ├── products/
│   │   ├── facial-serums.jpg
│   │   ├── moisturisers.jpg
│   │   ├── cleansers.jpg
│   │   ├── haircare.jpg
│   │   ├── bodycare.jpg
│   │   ├── mens-care.jpg
│   │   ├── sun-care.jpg
│   │   └── wellness.jpg
│   └── certifications/
│       ├── soil-association.svg
│       ├── cosmos.svg
│       ├── leaping-bunny.svg
│       ├── vegan-society.svg
│       └── gmp.svg
```

---

## Quick Wins (If Budget is Limited)

1. **Start with:** Logo + Hero image + 2-3 product photos
2. **Use stock sparingly:** Unsplash, Pexels for generic lab shots
3. **Focus on:** Your actual facility and products - authenticity beats polish
4. **Phone photography:** Modern phones can work with good lighting

---

## Once Images Are Ready

Simply replace the placeholder divs in the HTML:

```html
<!-- Replace this: -->
<div class="image-placeholder product-placeholder">
  <span>Facial Serums</span>
</div>

<!-- With this: -->
<img src="images/products/facial-serums.jpg" alt="Natural facial serums in glass dropper bottles" loading="lazy">
```

---

## Need Help?

The design is complete and ready for your content. Once you have the images, just:
1. Add them to the appropriate folders
2. Update the HTML to reference them
3. Remove the placeholder CSS classes

Your website will then be ready to deploy!
