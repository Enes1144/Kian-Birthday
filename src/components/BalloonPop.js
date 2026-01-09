import React, { useState } from 'react';
import './BalloonPop.css';

const BalloonPop = ({ onComplete }) => {
  const balloonColors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#a8dadc', '#f093fb'];
  const [balloons, setBalloons] = useState(
    balloonColors.map((color, index) => ({
      id: index,
      color,
      popped: false,
      message: [
        'You are an amazing friend! 🌟',
        'Hope this year brings you joy! 🎉',
        'Keep being awesome! 💪',
        'Wishing you the best! ✨',
        'Celebrate big today! 🎊'
      ][index]
    }))
  );

  const popBalloon = (id) => {
    setBalloons(prevBalloons => {
      const newBalloons = prevBalloons.map(balloon =>
        balloon.id === id ? { ...balloon, popped: true } : balloon
      );
      
      if (newBalloons.every(b => b.popped)) {
        setTimeout(() => onComplete(), 1000);
      }
      
      return newBalloons;
    });
  };

  return (
    <div className="balloon-pop-container">
      <div className="balloons-grid">
        {balloons.map(balloon => (
          <div key={balloon.id} className="balloon-wrapper">
            {!balloon.popped ? (
              <div
                className="balloon"
                style={{ backgroundColor: balloon.color }}
                onClick={() => popBalloon(balloon.id)}
              >
                <div className="balloon-string"></div>
              </div>
            ) : (
              <div className="balloon-message">
                {balloon.message}
              </div>
            )}
          </div>
        ))}
      </div>
      {balloons.every(b => b.popped) && (
        <div className="completion-message">
          🎉 You found all the messages! 🎉
        </div>
      )}
    </div>
  );
};

export default BalloonPop;