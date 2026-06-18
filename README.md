# Date Invitation App 💕

A beautiful, production-ready React application for romantic date invitations with interactive UI, animations, and Supabase integration.

## Features ✨

- 🎨 **Beautiful UI** - Soft pink gradients, glassmorphism cards, elegant typography
- 💕 **Interactive Invitation** - Unclickable "NO" button that runs away from your cursor
- 🎬 **Activity Selection** - Choose from 6 romantic date activities
- 📅 **Date & Time Picker** - Select your preferred date and time
- 🎉 **Confetti Animation** - Celebratory confetti on successful submission
- 📊 **Admin Dashboard** - View all submissions with CSV export
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- 🚀 **Production Ready** - Optimized for Vercel deployment

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Smooth animations
- **Supabase** - Backend & database
- **Vite** - Build tool
- **React Router** - Navigation
- **React Hot Toast** - Notifications
- **PapaParse** - CSV export

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn
- A Supabase account (free tier available at https://supabase.com)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/jorisboss/date-invitation-app.git
cd date-invitation-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up Supabase:
   - Create a new Supabase project
   - Create the `date_responses` table with this SQL:
   ```sql
   create table date_responses (
     id uuid primary key default gen_random_uuid(),
     activity text not null,
     selected_date date not null,
     selected_time text not null,
     created_at timestamptz default now()
   );
   ```

4. Configure environment variables:
```bash
cp .env.example .env.local
```

   Then edit `.env.local` with your Supabase credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

5. Start the development server:
```bash
npm run dev
```

   The app will open at `http://localhost:5173`

## Usage

### User Flow

1. **Invitation Screen** - User sees the date invitation with YES/NO buttons
   - The NO button can never be clicked (moves away on desktop, on touch mobile)
2. **Activity Selection** - Choose from 6 date activities
3. **Date Picker** - Select the date
4. **Time Picker** - Choose the time
5. **Summary** - Review all details before submission
6. **Success** - Confetti celebration and thank you message

### Admin Dashboard

Access the admin dashboard at `/admin` to:
- View all date responses in a table
- See submission timestamps
- Export data as CSV

## Project Structure

```
src/
├── components/
│   ├── FloatingHearts.tsx       # Floating heart animation component
│   ├── screens/
│   │   ├── InvitationScreen.tsx # Main invitation with NO button logic
│   │   ├── ActivityScreen.tsx   # Activity selection
│   │   ├── DatePickerScreen.tsx # Date picker
│   │   ├── TimePickerScreen.tsx # Time picker
│   │   ├── SummaryScreen.tsx    # Review and submit
│   │   └── SuccessScreen.tsx    # Confetti & thank you
│   └── index.ts
├── pages/
│   ├── Home.tsx                 # Main app orchestrator
│   ├── Admin.tsx                # Admin dashboard
│   └── index.ts
├── hooks/
│   ├── useNoButtonEscape.ts     # NO button escape logic
│   ├── useConfetti.ts           # Confetti animation
│   └── index.ts
├── lib/
│   └── supabase.ts              # Supabase client & functions
├── types/
│   └── index.ts                 # TypeScript types
├── App.tsx                      # Router setup
├── main.tsx                     # React entry point
└── index.css                    # Global styles
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com) and connect your GitHub account
3. Import the repository
4. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Click "Deploy"

Your app will be live at a Vercel URL!

### Deploy to Other Platforms

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder that can be deployed to any static hosting service (Netlify, GitHub Pages, etc.).

## Customization

### Change Activities

Edit `src/components/screens/ActivityScreen.tsx` and modify the `activities` array:

```typescript
const activities = [
  { id: 1, emoji: '☕', name: 'Coffee Date', label: 'Coffee Date' },
  // Add more...
]
```

### Change Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  'rose-soft': '#fdf1f5',
  'rose-light': '#fce7f3',
  'rose-accent': '#ec4899',
}
```

### Change NO Button Messages

Edit `src/hooks/useNoButtonEscape.ts` and modify the `playfulMessages` array.

## Database Schema

```sql
create table date_responses (
  id uuid primary key default gen_random_uuid(),
  activity text not null,
  selected_date date not null,
  selected_time text not null,
  created_at timestamptz default now()
);
```

## Performance Optimizations

- ✅ Code splitting with Vite
- ✅ Lazy loading of routes
- ✅ Optimized animations with Framer Motion
- ✅ Minified CSS with Tailwind
- ✅ Efficient re-renders with React best practices

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Environment Variables Not Loading

- Make sure `.env.local` is in the root directory
- Restart the dev server after adding variables
- Check variable names start with `VITE_`

### Supabase Connection Errors

- Verify URL and key are correct
- Check Supabase project is active
- Ensure `date_responses` table exists
- Check row-level security policies allow inserts

### NO Button Not Moving

- Make sure JavaScript is enabled
- Try a different browser
- Check browser console for errors

## License

MIT License - feel free to use this for your own date invitations!

## Contributing

Contributions are welcome! Feel free to submit a PR.

## Support

If you have any issues or questions, please open an issue on GitHub.

---

**Made with ❤️ for your special someone** 💕
