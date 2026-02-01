# Arsitektur Minimalis - Landing Page

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

A clean, minimalist landing page for an architecture firm featuring a monochrome design palette, responsive navigation, CSS Grid gallery, and smooth scroll reveal animations.

## ✨ Features

- **Minimalist Design** - Clean, monochrome color palette (blacks, whites, grays)
- **Fully Responsive** - Mobile-first design that works on all devices
- **Hamburger Menu** - Mobile-friendly navigation with smooth animations
- **CSS Grid Gallery** - Responsive project gallery using CSS Grid
- **Scroll Reveal** - Smooth animations as elements enter the viewport
- **SEO Optimized** - Semantic HTML5, meta tags, Open Graph, and structured data
- **Vanilla CSS** - No frameworks, easy to understand and customize
- **Clean Code** - Well-organized, commented, and maintainable

## 🎨 Design System

### Color Palette (Monochrome)

```css
--color-black: #000000 --color-gray-900: #1a1a1a --color-gray-800: #2d2d2d
  --color-gray-700: #404040 --color-gray-600: #666666 --color-gray-400: #999999
  --color-gray-300: #cccccc --color-gray-200: #e5e5e5 --color-gray-100: #f5f5f5
  --color-white: #ffffff;
```

### Typography

- **Font Family**: Inter (Google Fonts)
- **Weights**: 300 (Light), 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)

### Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: 480px - 767px
- **Small Mobile**: Below 480px

## Changing Colors

Edit the CSS variables in `style.css`:

```css
:root {
  --color-black: #000000;
  --color-white: #ffffff;
  /* Add your custom colors */
}
```

## Updating Content

1. **Hero Section** - Edit the title and subtitle in `index.html`
2. **About Section** - Update the text and statistics
3. **Services** - Modify the service cards (icon, title, description)
4. **Projects** - Replace image URLs and project information
5. **Contact** - Update contact details and form action

### Adding Images

Replace the Unsplash placeholder images with your own:

```html
<img src="your-image-path.jpg" alt="Description" loading="lazy" />
```

### Customizing Animations

Adjust animation timing in `style.css`:

```css
.reveal {
  transition:
    opacity 0.6s ease,
    transform 0.6s ease;
}
```

## Responsive Behavior

- **Desktop (>768px)**: Full navigation menu, 3-column grid for projects
- **Tablet (768px)**: Hamburger menu, 2-column grid for projects
- **Mobile (<480px)**: Hamburger menu, 1-column grid for projects

## 🔍 SEO Features

- ✅ Semantic HTML5 elements
- ✅ Meta description and keywords
- ✅ Open Graph tags for social sharing
- ✅ Twitter Card tags
- ✅ Structured data (JSON-LD)
- ✅ Canonical URL
- ✅ Proper heading hierarchy (H1, H2, H3)
- ✅ Alt text for images
- ✅ Lazy loading for images

## 🌐 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Opera (latest)

## 📄 Sections

1. **Navigation** - Fixed navbar with logo and menu
2. **Hero** - Full-height hero section with CTA
3. **About** - Company information with statistics
4. **Services** - Three service cards
5. **Projects** - CSS Grid gallery with 6 projects
6. **Contact** - Contact information and form
7. **Footer** - Copyright and social links

## 🎯 Performance

- **Vanilla CSS** - No framework overhead
- **Intersection Observer** - Efficient scroll animations
- **Lazy Loading** - Images load as needed
- **Minimal JavaScript** - Only essential functionality
- **Optimized Images** - Use WebP format for best performance

## 📝 License

This project is licensed under the MIT License with custom terms - see the [LICENSE](LICENSE) file for details.

**Author**: AG Web  
**Copyright**: © 2026 AG Web. All rights reserved.

## 🙏 Credits

- **Design & Development**: AG Web
- **Fonts**: [Inter](https://fonts.google.com/specimen/Inter) by Google Fonts
- **Images**: [Unsplash](https://unsplash.com) (placeholder images)

## 📞 Support

For questions, customization requests, or support, please contact AG Web.

---

**Made with ❤️ by AG Web**
