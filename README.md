# 🎂 A Birthday Website Worth Remembering ✨

A lovable, interactive, and beautifully animated birthday celebration website built purely with **React + Vite + CSS** (no backend required).

---

## 🌟 Key Highlights & Features

1. **Section 1: The Wishes (Hero First Impression)**
   - Staggered entrance animations (line-by-line slide & fade)
   - Personalized elegant typography (`Playfair Display`, `Dancing Script`, `Great Vibes`)
   - Gentle floating petals, soft glowing ambient orbs, and heart shower button
   - Smooth call-to-action buttons

2. **Section 2: Memories Storybook Gallery**
   - Polaroid-style cards with realistic tilt and hover micro-animations
   - Category filtering (*Early Days, Adventures, Cozy Moments, Fun & Laughs, Magic, Milestones*)
   - Interactive Lightbox Modal with full image zoom, custom date badge, caption, and story description

3. **Section 3: Interactive 3D Birthday Cake & Wishes**
   - 3D layered cake with 5 flickering candles
   - Tap individual candles or click **"Blow Out Candles"** to make a wish
   - Realistic flame flickers, smoke rise animation, and golden wish confirmation banner
   - Relight candles anytime

4. **Section 4: Secret Wax-Sealed Letter**
   - Vintage 3D envelope with crimson styling and gold wax seal
   - Tap the seal to break it: 3D flap opens, paper slides out and unfolds
   - Heartfelt personal message and signature

5. **Section 5: Interactive Pop Balloons**
   - Floating physics-inspired balloons
   - Click to POP each balloon with realistic sound effect & confetti shower
   - Reveals personalized hidden compliments and love notes

6. **Section 6: 3D Flip Cards ("Why You're So Special")**
   - 3D perspective flip cards with front & back highlights

7. **Section 7: Milestone Countdown Clock**
   - Real-time countdown timer to the birthday with automatic celebration unlock banner

8. **Section 8: Closing & Grand Fireworks**
   - Heartfelt closing quote & sender signature
   - Grand multi-burst fireworks launcher

9. **Live In-App Personalization & Color Themes**
   - Built-in live customizer modal (Click the 🪄 or ⚙️ icon in navbar)
   - Choose between 4 color themes: *Rose Gold*, *Lavender Dream*, *Sunset Peach*, and *Midnight Galaxy*
   - Change recipient name, date, messages, and signature in real time (persisted to localStorage)

10. **Web Audio Synthesizer (Zero external audio files required)**
    - Built-in music box "Happy Birthday" melody generator
    - Balloon pops, candle blowing, and sparkle chime sound effects
    - Mute/Unmute toggle in floating navbar

---

## 🚀 How to Run Locally

1. Open your terminal in this folder:
   ```bash
   cd "D:\software website"
   ```

2. Start the local development server:
   ```bash
   npm run dev
   ```

3. Open the URL displayed in the terminal (default: `http://localhost:3000`).

---

## 📸 How to Add Your Own Photos

You can replace the photo URLs in `src/data/birthdayData.js` under the `memories` array with:
- Local photos: place image files in `public/` or `src/assets/images/` and reference them (e.g., `image: "/my-photo-1.jpg"`)
- Direct image links / Cloudinary / Imgur URLs

---

## 🌐 How to Deploy (Free)

Since this project is completely static (React + CSS):

### Deploy to Vercel:
```bash
npm run build
npx vercel deploy --prod
```

### Deploy to Netlify / GitHub Pages:
- Run `npm run build`
- Upload the generated `dist/` folder directly to Netlify Drop (drag-and-drop).
