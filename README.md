# TraceForge Landing Page

A modern, responsive landing page for TraceForge - a platform that automatically generates source-grounded documentation by analyzing Git commit history, pull requests, and local changes.

## Features

- 🎨 **Modern UI**: Clean, developer-friendly design inspired by Linear, Notion, and Vercel
- 📱 **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile
- ⚡ **Interactive Demo**: Live chat interface showcasing AI-powered documentation
- 📧 **Waitlist Integration**: Email signup form ready for backend integration
- 🎭 **Smooth Animations**: Beautiful transitions and hover effects
- 🎯 **TypeScript**: Fully typed for better developer experience

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
TraceForge/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page
│   └── globals.css         # Global styles
├── components/
│   ├── Hero.tsx            # Hero section with CTA
│   ├── HowItWorks.tsx      # How it works flow
│   ├── Features.tsx        # Key features grid
│   ├── ChatDemo.tsx        # Interactive chat demo
│   ├── Waitlist.tsx        # Email signup form
│   └── Footer.tsx          # Footer with links
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## Sections

### Hero
- Eye-catching tagline
- Clear value proposition
- Call-to-action buttons
- Social proof

### How It Works
- 4-step visual flow
- Clear explanation of the process
- Animated cards with icons

### Features
- 6 key feature highlights
- Icon-based cards
- Hover effects and gradients

### Interactive Demo
- Mock chat interface
- Sample questions
- Simulated AI responses with source citations
- Shows the core value proposition in action

### Waitlist
- Email signup form
- Success/error states
- Loading animations
- Ready for backend integration

### Footer
- Social media links
- Navigation links
- Company information
- Legal links

## Customization

### Colors
Edit `tailwind.config.js` to change the primary color scheme:
```js
colors: {
  primary: {
    // Your custom color palette
  },
}
```

### Content
Update the content in each component file to match your specific messaging and branding.

### Backend Integration
The waitlist form in `components/Waitlist.tsx` currently uses a mock submission. Replace the `handleSubmit` function with your actual API endpoint:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setStatus('loading')
  
  try {
    const response = await fetch('/api/waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })
    
    if (response.ok) {
      setStatus('success')
      setMessage('Thanks for joining!')
    } else {
      setStatus('error')
      setMessage('Something went wrong. Please try again.')
    }
  } catch (error) {
    setStatus('error')
    setMessage('Something went wrong. Please try again.')
  }
}
```

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms
- **Netlify**: Connect your Git repository
- **AWS Amplify**: Deploy with `amplify publish`
- **Self-hosted**: Build with `npm run build` and serve the `.next` directory

## License

This project is created for TraceForge.

## Support

For questions or issues, contact: hello@traceforge.dev

