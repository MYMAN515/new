# 🚀 Quick Setup Guide - Puberty Buddy

## 📋 Step-by-Step Installation

### 1️⃣ Install Dependencies

```bash
cd puberty-buddy
npm install
```

This will install:
- ✅ React 19.2.0
- ✅ Vite 7.2.4
- ✅ Tailwind CSS 4.1.18
- ✅ Framer Motion 12.24.12
- ✅ Canvas Confetti
- ✅ Lucide React Icons

---

### 2️⃣ Add Missing Images

The app references some nutrition/hygiene images that need to be added to work fully. Here's what you need:

#### Required Images for `public/images/` folder:

**Hygiene & Action:**
- `DeodarantUse.jpg` - Photo/illustration of child using deodorant under arms
- `Exercise gif.gif` - Animated GIF of child exercising/jumping/running

**Nutrition:**
- `beacab0300882784e1d97eb56393125f.jpg` - Healthy balanced plate (proteins, veggies, grains)
- `f88f9062a3edc3cf74bcd2184269aa0d.jpg` - Fast food (burger, fries, soda)
- `9775da3c2a4161a31f942e557f542796.jpg` - Snack foods (chips, cookies)
- `5b6a07949f03f5e67ed3a1b98ded2755.jpg` - Fresh vegetables (carrots, broccoli, corn)
- `fe8a316ac3d16987fa5bf71283d3154c.jpg` - Child eating at a table with good manners
- `3e8d166c0b097476fe2960fee4c8269c.jpg` - Child ready to eat (holding utensils)
- `1dfe618f9e292ea130ef1fe95067d67b.jpg` - Child with fresh harvest/garden vegetables

**Sleep & Rest:**
- `c1e10dec70d2ac1abc48cc0f70b5d25a.jpg` - Child taking a nap during the day
- `9be86e95b8871a4e5f1609045f9dcd62.jpg` - Child sleeping at night in bed

#### ✨ Don't Worry!

The app includes **graceful fallbacks** - if any image is missing, it will automatically show a placeholder with the lesson title. The app will still work perfectly!

---

### 3️⃣ Start Development Server

```bash
npm run dev
```

Open your browser to `http://localhost:5173`

You should see:
- 🌊 A beautiful animated ocean background
- ☀️ A shining sun with rotating glow
- ☁️ Floating clouds
- 🏝️ Three floating islands:
  - 🌲 **Forest of Feelings** (green) - Emotions
  - 💧 **Sparkling Falls** (cyan) - Hygiene
  - 🏰 **Hero's Castle** (purple) - Confidence

---

### 4️⃣ Test the App

1. **Click the "Start Adventure!" button** in the welcome modal
2. **Click any island** - It should float up and glow
3. **Select a lesson** from the grid
4. **Go through the learning flow**:
   - 📖 Teach stage (read & learn)
   - 🎮 Quiz stage (click the correct image)
   - ⭐ Reward stage (confetti celebration!)

---

## 🎨 Where to Find Images

### Free Stock Photo Resources:

1. **Unsplash** (https://unsplash.com)
   - Search: "kid eating healthy", "child exercising", "child sleeping"

2. **Pexels** (https://pexels.com)
   - Search: "healthy food plate", "vegetables", "fast food"

3. **Pixabay** (https://pixabay.com)
   - Search: "child hygiene", "deodorant", "kid nap"

4. **Freepik** (https://freepik.com)
   - Search: "kid illustration", "healthy eating cartoon"

### Image Guidelines:

✅ **DO:**
- Use bright, colorful images
- Choose kid-friendly illustrations/photos
- Ensure images are at least 400x300px
- Use JPG or GIF format
- Show diversity in representation

❌ **DON'T:**
- Use copyrighted images without permission
- Use images that are too complex or busy
- Include text in images (use the app's text instead)

---

## 🖼️ Quick Image Renaming

If you have suitable images but they have different names, simply rename them to match:

**Example:**
```bash
# Your image: kid-using-deodorant.jpg
# Rename to: DeodarantUse.jpg

# Windows:
ren kid-using-deodorant.jpg DeodarantUse.jpg

# Mac/Linux:
mv kid-using-deodorant.jpg DeodarantUse.jpg
```

Then place in `public/images/` folder.

---

## 🔧 Customization Options

### Change Island Names

Edit `src/data.js`:

```javascript
{
  id: 'emotions',
  name: 'The Forest of Feelings', // ← Change this
  emoji: '🌲', // ← Change this
  // ...
}
```

### Change Colors

```javascript
{
  color: 'from-emerald-400 to-green-600', // ← Change gradient
  // ...
}
```

### Add More Emotions/Topics

Add new topic objects to the `topics` array:

```javascript
{
  id: 'excited',
  title: 'Excited',
  teach: {
    image: '/images/your-excited-image.jpg',
    text: 'This is EXCITED! 🎉',
    description: 'When we feel excited, we have lots of energy!'
  },
  quiz: {
    question: 'Click the EXCITED face!',
    options: [
      { image: '/images/excited.jpg', correct: true, label: 'Excited' },
      { image: '/images/calm.jpg', correct: false, label: 'Calm' },
      { image: '/images/happy.jpg', correct: false, label: 'Happy' }
    ]
  }
}
```

---

## 🎵 Sound Effects

The app uses free sound effects from Mixkit. They work automatically via CDN.

**Want to use your own sounds?**

1. Add MP3 files to `public/sounds/`
2. Update `src/data.js`:

```javascript
export const sounds = {
  correct: '/sounds/correct.mp3',
  wrong: '/sounds/wrong.mp3',
  complete: '/sounds/complete.mp3',
  click: '/sounds/click.mp3'
};
```

---

## 🌐 Build for Production

When you're ready to deploy:

```bash
# Build optimized production files
npm run build

# Preview production build
npm run preview
```

The `dist` folder will contain your production-ready app!

### Deploy to:
- **Netlify**: Drag & drop the `dist` folder
- **Vercel**: Connect your GitHub repo
- **GitHub Pages**: Push `dist` folder to `gh-pages` branch

---

## ✅ Checklist

Before launching, make sure:

- [ ] All dependencies installed (`npm install`)
- [ ] Images added to `public/images/` (or comfortable with placeholders)
- [ ] Dev server runs without errors (`npm run dev`)
- [ ] All three islands clickable and interactive
- [ ] Quiz system works (correct answers show confetti)
- [ ] Stars accumulate in header
- [ ] Sound toggle works
- [ ] Progress persists on refresh (localStorage)
- [ ] Welcome modal shows on first visit
- [ ] Golden flags appear on completed islands
- [ ] Build succeeds (`npm run build`)

---

## 🆘 Troubleshooting

### "Module not found" error
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Tailwind styles not applying
```bash
# Ensure Tailwind plugin is installed
npm install -D @tailwindcss/vite

# Check vite.config.js includes:
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

### Images not loading
1. Check browser console for 404 errors
2. Verify images are in `public/images/` (not `src/assets/`)
3. Ensure filenames match exactly (case-sensitive)
4. Try hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)

### Islands not floating/animating
1. Check browser console for JavaScript errors
2. Ensure Framer Motion is installed: `npm list framer-motion`
3. Try disabling "Reduce Motion" in system accessibility settings

---

## 🎉 You're All Set!

Your Puberty Buddy app is ready to teach kids about emotions, hygiene, and confidence in a fun, engaging way!

**Next Steps:**
1. Add your images or use placeholders
2. Customize content in `data.js`
3. Test all interactions
4. Share with your target audience!

---

<div align="center">

### 🌟 Happy Building! 🌟

Need help? Check the main `README.md` for detailed documentation.

</div>
