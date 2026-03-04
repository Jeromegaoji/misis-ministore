# 🚀 Quick Start Guide

## Installation

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Edit `.env.local` and add your email credentials:

   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   SMTP_FROM_EMAIL=noreply@misisministore.com
   STORE_OWNER_EMAIL=hello@misisministore.com
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

   **For Gmail:**
   1. Enable 2-factor authentication on your Google Account
   2. Go to https://myaccount.google.com/apppasswords
   3. Generate an "App Password" for "Mail" on "Windows Computer"
   4. Copy the 16-character password and paste in `SMTP_PASS`

3. **Start the dev server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser

## Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type check
npx tsc --noEmit

# Run ESLint
npm run lint
```

## Testing the Order Flow

1. Navigate to the website
2. Click "Shop Now" or scroll to products
3. Click "Order Now" on any product card
4. The product is added to the basket (icon shows count)
5. The page scrolls to the order section
6. You can add more items the same way
7. Fill in Name, Phone, Address, and Notes
8. Click "Send My Order →"
9. A success message appears
10. Check your email for the order confirmation (sent to `STORE_OWNER_EMAIL`)

## File Structure Quick Reference

```
app/
  └─ api/order/route.ts    ← Order endpoint
  └─ page.tsx              ← Main page
  └─ layout.tsx            ← Root layout
  └─ globals.css           ← Global styles

components/
  └─ *.tsx                 ← All UI components

lib/
  └─ products.ts           ← Product catalog
  └─ store.ts              ← Zustand basket
  └─ email.ts              ← Nodemailer config

types/
  └─ index.ts              ← TypeScript interfaces
```

## Customization

### Change Colors

Edit the CSS variables in `app/globals.css` or update Tailwind config in `tailwind.config.js`:

```js
colors: {
  'deep-rose': '#c4607f',    // Primary color
  blush: '#f9e4ec',          // Light backgrounds
  // ... etc
}
```

### Update Product Data

Edit `lib/products.ts` — add/remove products from the `PRODUCTS` array

### Modify Email Template

Edit the HTML template in `lib/email.ts` function `sendOrderEmail()`

### Change Store Owner Email

Update `STORE_OWNER_EMAIL` in `.env.local`

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms (AWS, Netlify, etc.)

```bash
npm run build
npm start
```

## Troubleshooting

### Email not sending?

- Check SMTP credentials in `.env.local`
- Ensure 2FA is enabled on Gmail account
- Verify "App Password" is correctly copied (16 chars, no spaces)
- Check spam folder for test emails

### Images not loading?

- Ensure all .jpeg files are in `/public/images/`
- Check file names match `lib/products.ts` exactly (case-sensitive)

### Build errors?

- Run `npm install` to ensure all deps are installed
- Run `npx tsc --noEmit` to check for type errors
- Clear `.next` folder and rebuild: `rm -rf .next && npm run build`

### Port 3000 already in use?

```bash
npm run dev -- -p 3001    # Use port 3001 instead
```

## Need Help?

Refer to:

- [Next.js Documentation](https://nextjs.org/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Zustand Docs](https://github.com/pmndrs/zustand)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

---

Happy selling! 🎀
