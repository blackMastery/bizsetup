# BizSetup - Business Essentials Setup Landing Page

A professional, conversion-optimized Next.js landing page for business setup services. Features modern design, responsive layout, and ready-to-customize components.

## 🚀 Features

- **Modern Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Google Fonts** (Playfair Display + DM Sans)
- **Responsive Design** - Works on all devices
- **SEO Optimized** with proper metadata
- **Smooth Animations** and transitions
- **Contact Form** ready for integration
- **3-Tier Pricing** structure
- **FAQ Section** with accordion
- **Professional Design** avoiding generic AI aesthetics

## 📋 Prerequisites

Before you begin, ensure you have:
- Node.js 18.0 or higher installed
- npm or yarn package manager

## 🛠️ Installation

1. **Extract or navigate to the project folder:**
   ```bash
   cd bizsetup-nextjs
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
bizsetup-nextjs/
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Main landing page
│   └── globals.css         # Global styles and animations
├── components/
│   ├── Navigation.tsx      # Header navigation
│   └── Hero.tsx           # Hero section component
├── public/                 # Static assets (add your logo here)
├── next.config.js         # Next.js configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies and scripts
```

## 🎨 Customization

### 1. Update Branding

**Change the business name:**
- Edit `components/Navigation.tsx` - Update "BizSetup"
- Edit `app/layout.tsx` - Update metadata
- Edit footer in `app/page.tsx`

**Add your logo:**
- Add logo file to `/public` folder
- Update Navigation component to use `<Image>` from `next/image`

### 2. Update Pricing

Edit the `pricingPlans` array in `app/page.tsx`:
```typescript
const pricingPlans = [
  {
    name: 'Your Plan Name',
    description: 'Description',
    price: 297,
    features: [...]
  }
]
```

### 3. Update Services

Edit the `services` array in `app/page.tsx` to add/remove/modify services.

### 4. Change Colors

The color scheme uses teal. To change:
- Edit `tailwind.config.js` for theme colors
- Update gradient classes in `app/globals.css`
- Search and replace color values in components

### 5. Connect Contact Form

The form currently shows an alert. To connect to a backend:

**Option 1: Formspree (Easiest)**
```typescript
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

**Option 2: Email Service (Resend, SendGrid, etc.)**
- Create API route in `app/api/contact/route.ts`
- Install email service package
- Update form to POST to `/api/contact`

**Option 3: CRM Integration**
- Integrate with HubSpot, Mailchimp, etc.
- Use their API in a server action

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_REPO_URL
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"
   - Your site is live!

### Deploy to Netlify

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy:**
   - Drag the `.next` folder to [netlify.com/drop](https://netlify.com/drop)
   - Or connect your GitHub repo

### Other Hosting Options

- **Cloudflare Pages**
- **AWS Amplify**
- **DigitalOcean App Platform**
- **Railway**

## 🔧 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## 📊 Analytics

To add Google Analytics:

1. **Install package:**
   ```bash
   npm install @next/third-parties
   ```

2. **Add to layout:**
   ```typescript
   import { GoogleAnalytics } from '@next/third-parties/google'
   
   export default function RootLayout({ children }) {
     return (
       <html>
         <body>
           {children}
           <GoogleAnalytics gaId="G-XXXXXXXXXX" />
         </body>
       </html>
     )
   }
   ```

## 🌐 Custom Domain

After deploying to Vercel/Netlify:

1. Buy domain from Namecheap, GoDaddy, etc.
2. Add domain in your hosting dashboard
3. Update DNS records (they'll show you how)
4. Wait 24-48 hours for DNS propagation

## 📝 Environment Variables

Create `.env.local` file for any secrets:

```bash
NEXT_PUBLIC_FORM_API=your_api_key
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

## 🎯 SEO Optimization

The site includes:
- ✅ Semantic HTML
- ✅ Meta descriptions
- ✅ Open Graph tags
- ✅ Responsive images (when you add them)
- ✅ Fast loading with Next.js optimization

**To improve further:**
- Add `sitemap.xml` and `robots.txt`
- Implement structured data (Schema.org)
- Optimize images (use WebP format)
- Add alt text to all images

## 🛡️ Security

- Form validation included
- Add rate limiting for form submissions
- Implement CAPTCHA if needed (hCaptcha, reCAPTCHA)
- Use environment variables for API keys

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎨 Design System

**Colors:**
- Primary: Teal (teal-700, teal-600)
- Accents: Orange for badges
- Neutrals: Gray scale

**Typography:**
- Headings: Playfair Display (serif)
- Body: DM Sans (sans-serif)

**Spacing:**
- Sections: py-20
- Containers: max-w-7xl
- Cards: p-8

## 🐛 Troubleshooting

**Port already in use:**
```bash
npm run dev -- -p 3001  # Use different port
```

**Build errors:**
```bash
rm -rf .next node_modules
npm install
npm run build
```

**TypeScript errors:**
- Check `tsconfig.json` settings
- Run `npm run lint` to see all errors

## 📞 Support

For issues or questions:
- Check Next.js docs: [nextjs.org/docs](https://nextjs.org/docs)
- Check Tailwind docs: [tailwindcss.com](https://tailwindcss.com)

## 📄 License

This project is provided as-is for your business use.

## 🚀 Next Steps

1. ✅ Customize branding and content
2. ✅ Add your logo
3. ✅ Connect contact form
4. ✅ Deploy to hosting
5. ✅ Add custom domain
6. ✅ Set up analytics
7. ✅ Start getting clients!

---

**Built with Next.js, TypeScript, and Tailwind CSS**
