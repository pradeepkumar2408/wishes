import React, { useState, useEffect } from 'react';
import { initialBirthdayData } from './data/birthdayData';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Memories from './components/Memories';
import BirthdayCake from './components/BirthdayCake';
import LetterReveal from './components/LetterReveal';
import CelebrationBalloons from './components/CelebrationBalloons';
import FlipCards from './components/FlipCards';
import Countdown from './components/Countdown';
import Footer from './components/Footer';
import ClickHeartBurst from './components/ClickHeartBurst';

// Styles
import './styles/global.css';
import './styles/navbar.css';
import './styles/hero.css';
import './styles/memories.css';
import './styles/cake.css';
import './styles/envelope.css';
import './styles/quiz.css';
import './styles/countdown.css';
import './styles/customizer.css';

export default function App() {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('birthday_site_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const rawMemories = (parsed.memories || initialBirthdayData.memories).filter(
          (m) => m.id !== 6 && m.title !== "To Many More Chapters"
        );

        const mergedMemories = rawMemories.map((m, idx) => {
          const defaultItem = initialBirthdayData.memories[idx];
          let itemImage = m.image;
          if (m.id === 1 && (!itemImage || itemImage.includes('unsplash.com/photo-1517841905240'))) {
            itemImage = '/photos/asha-portrait-1.png';
          }

          let photos = (m.photos && m.photos.length > 0)
            ? m.photos
            : (defaultItem?.photos || [{ id: `photo-${m.id}-1`, url: itemImage, caption: m.caption, date: m.date }]);

          // Update first photo of chapter 1 if it was unsplash
          if (m.id === 1 && photos[0] && photos[0].url.includes('unsplash.com/photo-1517841905240')) {
            photos = [
              { ...photos[0], url: '/photos/asha-portrait-1.png' },
              ...photos.slice(1)
            ];
          }

          // Update Chapter 1 default text if still using previous placeholder copy
          let itemCaption = m.caption;
          let itemStory = m.story;
          const oldCaption = "That unmistakable moment when a simple conversation turned into hours of endless laughter.";
          const oldStory = "From the very beginning, something about you felt like home. You made everything feel so natural and effortlessly joyful.";
          const newCaption = "This is the first time you've shared a picture of yourself without hesitation.";

          if (m.id === 1) {
            if (itemCaption === oldCaption) {
              itemCaption = newCaption;
            }
            if (itemStory === oldStory) {
              itemStory = "";
            }
            photos = photos.map((p) =>
              p.caption === oldCaption ? { ...p, caption: newCaption } : p
            );
          }

          // Update Chapter 2 & 3 defaults if still using previous placeholder copy
          let itemTitle = m.title;
          if (m.id === 2 && itemTitle === "Golden Hour Adventures") {
            itemTitle = "Picture of Us";
          }

          if (m.id === 3) {
            const oldCh3Title = "Spontaneous Coffee & Talks";
            const oldCh3Caption = "Steaming cups, silly jokes, and stories that made time stand completely still.";
            const oldCh3Story = "The simplest moments with you are my absolute favorite treasures. Just you, me, and honest conversations.";
            const newCh3Caption = "These pictures make me happy every time I look at them. ❤️";

            if (itemTitle === oldCh3Title) {
              itemTitle = "My Favorite Pictures Ever";
            }
            if (itemCaption === oldCh3Caption) {
              itemCaption = newCh3Caption;
            }
            if (itemStory === oldCh3Story) {
              itemStory = "";
            }
            photos = photos.map((p) =>
              p.caption === oldCh3Caption ? { ...p, caption: newCh3Caption } : p
            );
          }

          if (m.id === 4) {
            const oldCh4Title = "Unstoppable Laughs";
            const oldCh4Caption = "Tears in our eyes from laughing until our stomachs hurt over the silliest things.";
            const oldCh4Story = "Nobody understands my humor like you do. You have that rare gift of turning any bad day completely around.";
            const newCh4Caption = "First NightMare";

            if (itemTitle === oldCh4Title) {
              itemTitle = "Never Forgot This Picture";
            }
            if (itemCaption === oldCh4Caption) {
              itemCaption = newCh4Caption;
            }
            if (itemStory === oldCh4Story) {
              itemStory = "";
            }
            photos = photos.map((p) =>
              p.caption === oldCh4Caption ? { ...p, caption: newCh4Caption } : p
            );
          }

          if (m.id === 5) {
            const oldCh5Title = "Late Night Stargazing";
            const oldCh5Caption = "Under the quiet canopy of stars, sharing dreams and whispering secrets.";
            const oldCh5Story = "Looking at the stars reminded me how vast the universe is, and how incredibly lucky I am to share this era with you.";
            const newCh5Caption = "All the unforgetfull images";

            if (itemTitle === oldCh5Title) {
              itemTitle = "Wonderful Pictures 😂";
            }
            if (itemCaption === oldCh5Caption) {
              itemCaption = newCh5Caption;
            }
            if (itemStory === oldCh5Story) {
              itemStory = "";
            }
            photos = photos.map((p) =>
              p.caption === oldCh5Caption ? { ...p, caption: newCh5Caption } : p
            );
          }

          return {
            ...m,
            title: itemTitle,
            image: itemImage,
            caption: itemCaption,
            story: itemStory,
            photos
          };
        });

        const oldVaultPasswords = ["love", "open"];
        const oldVaultHints = [
          "Four letters, starts with 'L' and holds the world together ❤️ (Try: 'love' or your special word)",
          'try word "open"'
        ];
        const savedVault = parsed.vaultSecurity || {};
        const mergedVaultSecurity = {
          password: oldVaultPasswords.includes(savedVault.password) || !savedVault.password
            ? initialBirthdayData.vaultSecurity.password
            : savedVault.password,
          hint: oldVaultHints.includes(savedVault.hint) || !savedVault.hint
            ? initialBirthdayData.vaultSecurity.hint
            : savedVault.hint
        };

        return {
          ...initialBirthdayData,
          ...parsed,
          vaultSecurity: mergedVaultSecurity,
          memories: mergedMemories,
          theme: parsed.theme || 'midnight'
        };
      } catch (e) {
        console.warn('Failed to parse saved data:', e);
      }
    }
    return initialBirthdayData;
  });

  // Apply theme to document element
  useEffect(() => {
    if (data.theme) {
      document.documentElement.setAttribute('data-theme', data.theme);
    }
    // Update browser tab title
    document.title = `Happy Birthday ${data.recipientName} ✨ A Special Day!`;
  }, [data.theme, data.recipientName]);

  // Generate gentle falling petals
  const petals = Array.from({ length: 14 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 95}%`,
    duration: `${8 + Math.random() * 8}s`,
    delay: `${Math.random() * 6}s`,
    size: `${18 + Math.random() * 16}px`,
    icon: ['🌸', '✨', '💖', '💐', '🎂', '🌷'][i % 6]
  }));

  return (
    <div className="app-container">
      {/* Interactive Glowing Click Hearts */}
      <ClickHeartBurst />

      {/* Intro Loading Screen */}
      <LoadingScreen recipientName={data.recipientName} />

      {/* Ambient Glowing Background Orbs */}
      <div className="bg-ambient-layer">
        <div className="ambient-orb ambient-orb-1"></div>
        <div className="ambient-orb ambient-orb-2"></div>
        <div className="ambient-orb ambient-orb-3"></div>

        {/* Floating Gentle Petals / Sparkles */}
        {petals.map((petal) => (
          <div
            key={petal.id}
            className="floating-petal"
            style={{
              left: petal.left,
              animationDuration: petal.duration,
              animationDelay: petal.delay,
              fontSize: petal.size,
            }}
          >
            {petal.icon}
          </div>
        ))}
      </div>

      {/* Floating Navbar */}
      <Navbar recipientName={data.recipientName} />

      {/* Main Content */}
      <main>
        {/* Phase 2: Wishes Section */}
        <Hero data={data} />

        {/* Phase 3: Memories Gallery (Password Protected Vault & Photo Albums) */}
        <Memories
          memories={data.memories}
          vaultSecurity={data.vaultSecurity}
          recipientName={data.recipientName}
        />

        {/* Phase 4: Signature Feature 1 - Interactive Birthday Cake & Wish */}
        <BirthdayCake cakeData={data.cake} recipientName={data.recipientName} />

        {/* Phase 4: Signature Feature 2 - Secret Wax Sealed Letter */}
        <LetterReveal
          letterData={data.letter}
          recipientName={data.recipientName}
          senderName={data.senderName}
        />

        {/* Interactive Pop Balloons */}
        <CelebrationBalloons
          balloons={data.balloons}
          recipientName={data.recipientName}
        />

        {/* Interactive 3D Flip Cards */}
        <FlipCards
          reasons={data.reasons}
          recipientName={data.recipientName}
        />

        {/* Countdown to Milestone */}
        <Countdown
          birthdayDate={data.birthdayDate}
          recipientName={data.recipientName}
          age={data.age}
        />
      </main>

      {/* Closing & Footer */}
      <Footer
        recipientName={data.recipientName}
        senderName={data.senderName}
      />
    </div>
  );
}
