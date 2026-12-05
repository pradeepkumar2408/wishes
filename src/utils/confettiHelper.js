import confetti from 'canvas-confetti';

export const fireHeartsConfetti = () => {
  const count = 40;
  const defaults = {
    origin: { y: 0.7 },
    zIndex: 9999,
  };

  function fire(particleRatio, opts) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio),
    });
  }

  fire(0.25, {
    spread: 26,
    startVelocity: 55,
    colors: ['#ff4d79', '#ff85a2', '#ffd1dc', '#ffb6c1', '#e056fd'],
    shapes: ['circle'],
  });

  fire(0.2, {
    spread: 60,
    colors: ['#ff6b81', '#f8a5c2', '#f3a683', '#fad390'],
  });

  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 0.8,
    colors: ['#ff9ff3', '#feca57', '#ff6b6b', '#48dbfb', '#1dd1a1'],
  });

  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    scalar: 1.2,
    colors: ['#ffffff', '#ff9a9e', '#fecfef'],
  });

  fire(0.1, {
    spread: 120,
    startVelocity: 45,
    colors: ['#ff758c', '#ff7eb3', '#fbc2eb', '#a6c1ee'],
  });
};

export const fireCandleWishConfetti = (x = 0.5, y = 0.5) => {
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { x, y },
    colors: ['#ffd700', '#ff9ff3', '#ff6b81', '#fbc531', '#e84118', '#9c88ff'],
    zIndex: 9999
  });
};

export const fireContinuousFireworks = (durationMs = 3000) => {
  const animationEnd = Date.now() + durationMs;
  const interval = setInterval(() => {
    const timeLeft = animationEnd - Date.now();
    if (timeLeft <= 0) {
      return clearInterval(interval);
    }
    const particleCount = 40 * (timeLeft / durationMs);
    confetti({
      particleCount,
      startVelocity: 30,
      spread: 360,
      ticks: 60,
      origin: {
        x: Math.random(),
        y: Math.random() * 0.5 + 0.1
      },
      colors: ['#ff4d79', '#feca57', '#48dbfb', '#ff9ff3', '#1dd1a1', '#ffffff'],
      zIndex: 9999
    });
  }, 250);
};
