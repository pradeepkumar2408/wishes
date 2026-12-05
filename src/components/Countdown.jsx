import React, { useState, useEffect } from 'react';
import { Clock, Gift, Sparkles } from 'lucide-react';
import { fireHeartsConfetti } from '../utils/confettiHelper';

export default function Countdown({ birthdayDate, recipientName, age }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isToday: false,
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      let targetYear = now.getFullYear();
      
      let target = new Date(birthdayDate);
      if (isNaN(target.getTime())) {
        target = new Date(`${targetYear}-10-15T00:00:00`);
      } else {
        target.setFullYear(targetYear);
      }

      // If already passed this year, set to next year
      if (now > target && (now.getDate() !== target.getDate() || now.getMonth() !== target.getMonth())) {
        target.setFullYear(targetYear + 1);
      }

      const diff = target.getTime() - now.getTime();
      const isBirthdayToday = (now.getDate() === target.getDate() && now.getMonth() === target.getMonth());

      if (isBirthdayToday || diff <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isToday: true,
        });
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        setTimeLeft({
          days,
          hours,
          minutes,
          seconds,
          isToday: false,
        });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [birthdayDate]);

  return (
    <section id="countdown" className="section-wrapper">
      <div className="container" style={{ textAlign: 'center' }}>
        <div className="section-header">
          <div className="section-tag">
            <Clock size={16} />
            <span>Celebration Clock</span>
          </div>
          <h2 className="section-title">
            The Big <span className="cursive">Milestone</span>
          </h2>
          <p className="section-desc">
            Counting down every magical second until we celebrate {recipientName}'s wonderful day!
          </p>
        </div>

        {timeLeft.isToday ? (
          <div className="celebration-unlocked-banner">
            🎉 Today Is The Big Day! Happy Birthday {recipientName}! 🎉
            <p style={{ fontSize: '1rem', marginTop: 8, opacity: 0.9 }}>
              May Chapter {age || 21} be the most magnificent year of your life!
            </p>
          </div>
        ) : (
          <div className="countdown-grid">
            <div className="countdown-box">
              <div className="countdown-number">{timeLeft.days}</div>
              <div className="countdown-label">Days</div>
            </div>
            <div className="countdown-box">
              <div className="countdown-number">{timeLeft.hours}</div>
              <div className="countdown-label">Hours</div>
            </div>
            <div className="countdown-box">
              <div className="countdown-number">{timeLeft.minutes}</div>
              <div className="countdown-label">Minutes</div>
            </div>
            <div className="countdown-box">
              <div className="countdown-number">{timeLeft.seconds}</div>
              <div className="countdown-label">Seconds</div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
