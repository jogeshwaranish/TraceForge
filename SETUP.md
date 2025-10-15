# TraceForge Landing Page - Setup Guide

## Quick Start

Follow these steps to get your TraceForge landing page up and running:

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Lucide React (for icons)

### 2. Run Development Server

```bash
npm run dev
```

The site will be available at [http://localhost:3000](http://localhost:3000)

### 3. Make It Your Own

#### Update Content
- **Hero Section**: Edit `components/Hero.tsx` to update tagline and CTA text
- **Features**: Modify `components/Features.tsx` to highlight your unique features
- **Chat Demo**: Customize responses in `components/ChatDemo.tsx`
- **Footer**: Update social links in `components/Footer.tsx`

#### Change Colors
Edit `tailwind.config.js` to update the color scheme:
```javascript
colors: {
  primary: {
    50: '#your-color',
    // ... rest of shades
  },
}
```

#### Connect to Backend
Replace the mock form submission in `components/Waitlist.tsx` with your API:
```typescript
const response = await fetch('YOUR_API_ENDPOINT', {
  method: 'POST',
  body: JSON.stringify({ email }),
})
```

## Project Features

✅ **Fully Responsive** - Works on all devices
✅ **Type-Safe** - Built with TypeScript
✅ **Modern Design** - Clean, developer-friendly aesthetic
✅ **Interactive Demo** - Live chat interface
✅ **Smooth Animations** - Polished user experience
✅ **SEO Ready** - Proper meta tags and structure
✅ **Production Ready** - Optimized for deployment

## Deployment

### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Option 2: Build and Deploy Manually
```bash
npm run build
npm start
```

## Next Steps

1. **Add Analytics**: Integrate Google Analytics or Plausible
2. **Connect Waitlist**: Hook up to your email service (Mailchimp, ConvertKit, etc.)
3. **Add Blog**: Create a `/blog` directory for content marketing
4. **Implement Auth**: Add sign-in flow when product is ready
5. **SEO Optimization**: Add sitemap and meta tags for better discoverability

## Need Help?

- Check the main README.md for detailed documentation
- Review individual component files for inline comments
- Contact: hello@traceforge.dev

---

**Built with ❤️ for developers who care about documentation**

