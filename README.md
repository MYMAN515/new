# 🗺️ Puberty Buddy: The Hero's Journey

> **A High-Fidelity, Production-Grade Educational Game for Children**

An immersive 3D isometric educational experience that teaches children about emotional intelligence, hygiene, and self-confidence through gamification.

![React](https://img.shields.io/badge/React-19.2.0-61dafb?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646cff?style=for-the-badge&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.18-38bdf8?style=for-the-badge&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.24.12-ff0055?style=for-the-badge&logo=framer)

---

## ✨ Features

### 🎨 Visual Experience
- **3D Isometric Islands**: Pure CSS 3D transforms create floating islands with depth and shadows
- **Living Ocean Background**: Animated gradient with floating waves, clouds, and sea creatures
- **Glassmorphism Modals**: Backdrop-blur effects for modern, polished UI
- **Smooth Animations**: Framer Motion powers all interactions with spring physics

### 🎮 Gamification
- **Progressive Learning**: Teach → Quiz → Reward flow for each topic
- **Star Collection System**: Track progress with visual star counter
- **Confetti Celebrations**: Canvas-confetti rewards for correct answers
- **Sound Effects**: Audio feedback for all interactions
- **Achievement System**: Golden flags appear on completed islands

### ♿ Accessibility
- **Keyboard Navigation**: Full support for keyboard-only users
- **Focus Indicators**: Clear focus states with 4px golden outlines
- **Reduced Motion**: Respects `prefers-reduced-motion` system setting
- **Screen Reader Friendly**: Semantic HTML and ARIA labels
- **Kid-Friendly Fonts**: Fredoka and Nunito for readability

### 📚 Educational Content

#### 🌲 Island 1: The Forest of Feelings (Emotional Intelligence)
Learn to recognize and express 9 core emotions:
- Happy 😊 | Sad 😢 | Angry 😠
- Calm 😌 | Tired 😫 | Sleepy 💤
- Shy 🙈 | Shocked 😲 | Worried 😟

#### 💧 Island 2: The Sparkling Falls (Hygiene & Health)
Master healthy habits:
- Using deodorant 🧴
- Exercising regularly 💪
- Eating healthy foods 🥗
- Understanding "sometimes foods" 🍔
- Good eating habits 🍽️
- Rest and sleep 😴🌙

#### 🏰 Island 3: The Hero's Castle (Confidence & Self-Esteem)
Build unshakeable confidence:
- Morning affirmations 🌅
- Joyful self-reflection 😄
- Discovering your inner hero 🦸
- Being a champion 🏆
- Dreaming big 👩‍⚕️
- Courage and bravery 🏔️
- Self-love practices 💖
- Positive affirmations 🌟

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Navigate to project directory
cd puberty-buddy

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to see the app!

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
puberty-buddy/
├── public/
│   └── images/               # All educational images
│       ├── Screenshot_*.jpg  # Emotion faces
│       ├── IMG-*.jpg         # Confidence cards
│       ├── DeodarantUse.jpg  # Hygiene
│       ├── Exercise gif.gif  # Exercise animation
│       └── [nutrition/sleep images]
├── src/
│   ├── App.jsx              # Main 3D map with floating islands
│   ├── LessonModal.jsx      # Interactive learning modal
│   ├── data.js              # Complete educational content
│   ├── index.css            # Custom animations & styles
│   └── main.jsx             # React entry point
├── package.json
├── vite.config.js
└── tailwind.config.js
```

---

## 🖼️ Required Images

### ⚠️ Missing Images (Need to be added to `public/images/`)

The following images are referenced in the code but need to be added:

#### Hygiene & Nutrition Module:
- `DeodarantUse.jpg` - Child using deodorant
- `Exercise gif.gif` - Exercise animation
- `beacab0300882784e1d97eb56393125f.jpg` - Healthy balanced plate
- `f88f9062a3edc3cf74bcd2184269aa0d.jpg` - Fast food (burger & fries)
- `9775da3c2a4161a31f942e557f542796.jpg` - Snacks
- `5b6a07949f03f5e67ed3a1b98ded2755.jpg` - Vegetables (carrots, broccoli, corn)
- `fe8a316ac3d16987fa5bf71283d3154c.jpg` - Boy eating at table
- `3e8d166c0b097476fe2960fee4c8269c.jpg` - Ready to eat
- `1dfe618f9e292ea130ef1fe95067d67b.jpg` - Girl with fresh harvest
- `c1e10dec70d2ac1abc48cc0f70b5d25a.jpg` - Nap time
- `9be86e95b8871a4e5f1609045f9dcd62.jpg` - Night sleep

**Note**: The app includes graceful fallbacks with placeholder images if these files are missing.

---

## 🎨 Design System

### Color Palette

#### Island 1: Forest of Feelings
```css
Primary: emerald-400 → green-600
Glow: emerald-400/60
Shadow: emerald-600/50
```

#### Island 2: Sparkling Falls
```css
Primary: cyan-400 → blue-500
Glow: cyan-400/60
Shadow: cyan-600/50
```

#### Island 3: Hero's Castle
```css
Primary: purple-400 → violet-600
Glow: purple-400/60
Shadow: purple-600/50
```

#### Accent Colors
- Stars & Rewards: `yellow-300` → `orange-500`
- Success: `green-500`
- Error: `red-500`

### Typography
```css
Font Family: 'Fredoka', 'Nunito', 'Comic Sans MS', cursive
Weights: 400, 500, 600, 700, 800, 900
```

### Animations

#### Island Float
```css
Duration: 3-4s per island (staggered)
Easing: easeInOut
Motion: y: [0, -15px, 0]
```

#### Wave Animation
```css
Duration: 15-25s
Motion: Infinite horizontal scroll
```

#### Confetti Burst
```javascript
Particle Count: 200
Spread: 26°-120°
Origin: { y: 0.7 }
```

---

## 🧩 Key Components

### `App.jsx`
**The Hero's Map** - Main interface featuring:
- Ocean background with animated gradients
- Animated sun, clouds, and birds
- Three floating isometric islands
- Progress tracking header
- Sound toggle
- Welcome modal for first-time users
- Achievement celebration toast

### `LessonModal.jsx`
**The Learning Experience** - Multi-stage modal:
1. **Topic Selection**: Grid of available lessons with completion badges
2. **Teach Stage**: Large image with educational text
3. **Quiz Stage**: Interactive 3-option image quiz
4. **Reward Stage**: Confetti celebration with star reward

### `data.js`
**Content Management** - Centralized data structure:
- 3 islands with unique themes
- 27 total lessons (9 per island)
- Each lesson includes teach + quiz content
- Sound effect URLs
- Image asset mapping

### `index.css`
**Custom Styles** - Advanced CSS:
- 3D island transforms with layered shadows
- Wave SVG animations
- Glassmorphism effects
- Custom scrollbar styling
- Golden flag animations
- Responsive breakpoints

---

## 🎮 User Flow

```
┌─────────────────┐
│  Welcome Modal  │
│  "Start Hero    │
│   Journey!"     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Hero's Map    │
│  🌲 💧 🏰      │
│  Select Island  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Island Overview │
│  Progress: 40%  │
│  Pick a Lesson  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Teach Stage    │
│  Image + Text   │
│  "Let's Play!"  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Quiz Stage    │
│  3 Image Cards  │
│  Click Answer   │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
    ▼         ▼
[Wrong]   [Correct!]
Shake     Confetti
Try Again    │
    │         ▼
    │    ┌─────────────┐
    │    │ Reward ⭐   │
    │    │ "Amazing!"  │
    │    └──────┬──────┘
    │           │
    └───────────┘
         │
         ▼
    [More Lessons?]
```

---

## 🔧 Technology Stack

| Category | Technology | Purpose |
|----------|-----------|---------|
| **Framework** | React 19.2.0 | UI library |
| **Build Tool** | Vite 7.2.4 | Fast dev server & bundler |
| **Styling** | Tailwind CSS 4.1.18 | Utility-first CSS |
| **Animation** | Framer Motion 12.24.12 | Declarative animations |
| **Celebration** | canvas-confetti | Reward effects |
| **Icons** | Lucide React | Beautiful icon set |
| **Audio** | Web Audio API | Sound effects |
| **Storage** | localStorage | Progress persistence |

---

## 🎯 Development Highlights

### 3D Isometric Effect
Islands use `transform: rotateX(60deg) rotateZ(-45deg)` with layered `box-shadow` to create pseudo-3D depth:

```css
.island-base {
  transform: rotateX(10deg) rotateY(-5deg);
  box-shadow: 
    0 20px 40px -10px rgba(0, 0, 0, 0.3),
    inset 0 -10px 30px -10px rgba(0, 0, 0, 0.2),
    inset 0 10px 30px -10px rgba(255, 255, 255, 0.3);
}
```

### Glassmorphism
Modal overlays use modern backdrop-blur for depth:

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(8px);
}
```

### Progress Persistence
User progress saves automatically to localStorage:

```javascript
const [progress, setProgress] = useState(() => {
  const saved = localStorage.getItem('puberty-buddy-progress');
  return saved ? JSON.parse(saved) : {};
});

useEffect(() => {
  localStorage.setItem('puberty-buddy-progress', JSON.stringify(progress));
}, [progress]);
```

---

## 🎨 Customization Guide

### Adding a New Island

1. **Update `data.js`**:
```javascript
{
  id: 'new-island',
  name: 'Island Name',
  emoji: '🎨',
  description: 'Learn something new!',
  color: 'from-pink-400 to-red-600',
  position: { x: 75, y: 45 },
  icon: 'customIcon',
  topics: [/* lesson objects */]
}
```

2. **Add icon mapping in `App.jsx`**:
```javascript
const getIslandIcon = (iconName) => {
  switch (iconName) {
    case 'customIcon': return YourIcon;
    // ...
  }
};
```

3. **Add images to `public/images/`**

### Changing Colors
Edit the `color`, `bgColor`, `shadowColor`, and `glowColor` properties in each island object.

### Adjusting Island Positions
Modify the `position: { x, y }` percentages (0-100).

### Adding Sound Effects
Replace URLs in `data.js` → `sounds` object with your own audio files.

---

## 📱 Responsive Design

- **Mobile**: Single column layouts, larger touch targets
- **Tablet**: 2-column grids for lessons
- **Desktop**: 3-column grids, full animations

Breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

---

## 🐛 Troubleshooting

### Images not loading?
1. Ensure images are in `public/images/`
2. Check console for 404 errors
3. Verify image filenames match exactly (case-sensitive)
4. Placeholders will auto-generate if images are missing

### Animations too fast/slow?
Edit `transition` durations in Framer Motion components:
```javascript
transition={{ duration: 2 }} // Adjust this value
```

### Sound not playing?
- Check browser autoplay policy
- Ensure URLs are accessible
- Volume is set in code: `audio.volume = 0.5`

---

## 🌟 Future Enhancements

- [ ] Multi-language support (i18n)
- [ ] Parent dashboard for tracking progress
- [ ] Printable certificates for completion
- [ ] More islands (Friendship, Online Safety, Physical Changes)
- [ ] Voice narration for text content
- [ ] Downloadable offline mode (PWA)
- [ ] Leaderboards and social features
- [ ] Customizable avatar system

---

## 📄 License

This project is created for educational purposes.

---

## 🙏 Acknowledgments

- **Framer Motion** for buttery-smooth animations
- **Tailwind CSS** for rapid styling
- **Lucide Icons** for beautiful, consistent icons
- **Canvas Confetti** for celebration effects
- **Vite** for lightning-fast development

---

## 📞 Support

For issues or questions:
1. Check this README first
2. Inspect browser console for errors
3. Verify all dependencies are installed
4. Ensure images are in the correct location

---

<div align="center">

### Made with 💜 for Children's Education

**Puberty Buddy** - Where Learning Meets Adventure! 🗺️✨

[Start Development](#getting-started) • [View Demo](#) • [Report Bug](#)

</div>
