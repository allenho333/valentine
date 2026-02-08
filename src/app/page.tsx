'use client';

import { useState, useEffect, useRef } from 'react';

export default function Home() {
  const [stage, setStage] = useState(1); // 1 = Valentine, 2 = Civil Union, 3 = Success
  const [noBtnPosition, setNoBtnPosition] = useState<{ top: string; left: string; position: 'static' | 'fixed' }>({
    top: 'auto',
    left: 'auto',
    position: 'static',
  });

  const noBtnRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const gifs = {
    valentine: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbXNqaWdhMzVmcjczY2J6OThpZWh5Y3VwMmR5Y3VwMmR5Y3VwMmR5YyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/cLS1cfxvGOPVpf9g3y/giphy.gif",
    civilWait: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbmM0ZGl6Zno4eWR6eWR6eWR6eWR6eWR6eWR6eWR6eWR6eWR6eWZ6eSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/MDJ9IbxxvDUQM/giphy.gif",
    success: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZno4eWR6eWR6eWR6eWR6eWR6eWR6eWR6eWR6eWR6eWZ6eSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/26FLdmIp6wJr91JAI/giphy.gif"
  };

  const moveNoButton = () => {
    if (!noBtnRef.current) return;

    // Calculate available space
    const maxX = window.innerWidth - noBtnRef.current.offsetWidth - 20;
    const maxY = window.innerHeight - noBtnRef.current.offsetHeight - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    setNoBtnPosition({
      top: `${randomY}px`,
      left: `${randomX}px`,
      position: 'fixed',
    });
  };

  const handleYesClick = () => {
    if (stage === 1) {
      setStage(2);
      // Reset button position
      setNoBtnPosition({ top: 'auto', left: 'auto', position: 'static' });
    } else if (stage === 2) {
      setStage(3);
    }
  };

  // Confetti effect
  useEffect(() => {
    if (stage === 3) {
      // Simple heart rain implementation
      const createHeart = () => {
        const heart = document.createElement('div');
        heart.innerText = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '-50px';
        heart.style.fontSize = Math.random() * 20 + 20 + 'px';
        heart.style.animation = `fall ${Math.random() * 3 + 2}s linear`;
        heart.style.zIndex = '999';
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 5000);
      };

      const interval = setInterval(createHeart, 250);

      const style = document.createElement('style');
      style.innerHTML = `
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
          }
        }
      `;
      document.head.appendChild(style);

      return () => {
        clearInterval(interval);
        style.remove(); // Cleanup
      };
    }
  }, [stage]);

  return (
    <>
      <div className="background-animation"></div>

      {stage < 3 ? (
        <div className="glass-container" ref={containerRef}>
          <h1 className="title">
            {stage === 1 ? "Cristel Rodriguez, Would you like to be my Valentine?" : "Cristel Rodriguez, Would you like to be my civil union of Allen (Guanghong) He?"}
          </h1>
          <div className="gif-container">
            <img
              src={stage === 1 ? gifs.valentine : gifs.civilWait}
              alt="Cute bear asking"
              className="cute-gif"
            />
          </div>
          <div className="buttons">
            <button className="btn yes-btn" onClick={handleYesClick}>Yes</button>
            <button
              ref={noBtnRef}
              className="btn no-btn"
              style={{
                position: noBtnPosition.position,
                top: noBtnPosition.top,
                left: noBtnPosition.left,
                zIndex: 100
              }}
              onMouseOver={moveNoButton}
              onTouchStart={(e) => { e.preventDefault(); moveNoButton(); }}
              onClick={(e) => { e.preventDefault(); moveNoButton(); }}
            >
              No
            </button>
          </div>
        </div>
      ) : (
        <div className="glass-container success-message">
          <h1 className="title">Yay! I love you! ❤️</h1>
          <div className="gif-container">
            <img src={gifs.success} alt="Happy celebration" className="cute-gif" />
          </div>
          <p className="subtitle">Best decision ever!</p>
        </div>
      )}
    </>
  );
}
