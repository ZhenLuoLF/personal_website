# Personal Website

A minimalist dual-theme personal website built with Next.js, featuring separate academic and photography sections with distinct design aesthetics.

## Features

### Academic Section (White Theme)
- Clean, minimalist design focused on readability
- Sections for education, research interests, publications, and contact information
- Typography optimized for academic content
- Professional layout with subtle spacing and borders

### Photography Section (Black Theme)
- Dark, gallery-focused design for visual impact
- Interactive photo gallery with category filtering
- Full-screen photo modal for detailed viewing
- Photo-friendly layout optimized for showcasing visual work

### Technical Features
- Built with Next.js 15 and TypeScript
- Styled with Tailwind CSS for responsive design
- Optimized images with Next.js Image component
- Smooth transitions and hover effects
- SEO-friendly structure

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd personal-site
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) to view the website.

## Customization Guide

### 1. Personal Information

#### Academic Page (`src/app/academic/page.tsx`)
- Update your name, title, and university information
- Modify the "About" section with your research background
- Add your education history in the Education section
- Update research interests to match your field
- Replace sample publications with your actual papers
- Update contact information and links

#### Photography Page (`src/app/photography/page.tsx`)
- Replace the sample photos array with your actual photographs
- Update photo categories to match your portfolio
- Modify the "About My Photography" section
- Update equipment and style information
- Add your social media and contact links

### 2. Photos and Images

#### Adding Your Photos
1. Place your photos in the `public/photos/` directory
2. Update the `photos` array in `src/app/photography/page.tsx`:
```javascript
const photos = [
  {
    id: 1,
    title: 'Your Photo Title',
    src: '/photos/your-photo.jpg', // Local path
    description: 'Photo description',
    category: 'Your Category'
  },
  // Add more photos...
]
```

#### Using External Images
- For external images (like Unsplash), add domains to `next.config.js`
- Current config includes Unsplash for demo purposes

### 3. Styling and Colors

#### Academic Theme
Colors are defined in `src/app/globals.css` under `.academic-theme`:
- Background: White (`bg-white`)
- Text: Various gray shades for hierarchy
- Accent: Blue for links

#### Photography Theme  
Colors are defined under `.photo-theme`:
- Background: Black (`bg-black`)
- Text: White and gray shades
- Accent: White for selected elements

#### Custom Colors
You can modify colors in `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      academic: {
        // Custom academic theme colors
      },
      photo: {
        // Custom photography theme colors
      }
    }
  }
}
```

### 4. Typography

Fonts are imported in `globals.css`:
- **Inter**: Sans-serif for body text
- **Crimson Text**: Serif for academic content (if needed)

To change fonts:
1. Update the Google Fonts import in `globals.css`
2. Modify the `fontFamily` in `tailwind.config.js`

### 5. Navigation

The navigation component (`src/components/Navigation.tsx`) automatically adapts to light/dark themes. To customize:
- Modify the component props and styling
- Update navigation links
- Change the logo/home link text

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
The site works with any platform supporting Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

### Build Commands
```bash
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## File Structure

```
personal-site/
├── src/
│   ├── app/
│   │   ├── academic/
│   │   │   └── page.tsx          # Academic page
│   │   ├── photography/
│   │   │   └── page.tsx          # Photography page
│   │   ├── globals.css           # Global styles
│   │   ├── layout.tsx            # Root layout
│   │   └── page.tsx              # Homepage
│   └── components/
│       └── Navigation.tsx        # Shared navigation
├── public/
│   └── photos/                   # Your photo directory
├── next.config.js                # Next.js configuration
├── tailwind.config.js            # Tailwind configuration
└── package.json
```

## SEO and Meta Information

Update meta information in:
- `src/app/layout.tsx` for global meta tags
- Individual page components for page-specific SEO

## Performance Optimization

The site includes several optimizations:
- Next.js Image component for automatic image optimization
- Tailwind CSS for minimal bundle size
- Static generation for fast loading
- WebP/AVIF image formats when supported

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For questions or issues:
- Create an issue in the GitHub repository
- Review the Next.js documentation
- Check Tailwind CSS documentation for styling questions