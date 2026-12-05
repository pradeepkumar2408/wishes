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
  const [data] = useState(() => {
    localStorage.removeItem('birthday_site_data');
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
