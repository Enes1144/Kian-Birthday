import React, { useState, useEffect } from 'react';
import './BirthdayCard.css';

const BirthdayCard = () => {
  const [stage, setStage] = useState('intro'); // intro, main, reveal, finale
  const [typedText, setTypedText] = useState('');
  const [revealedMessages, setRevealedMessages] = useState([]);
  const [showParticles, setShowParticles] = useState(false);

  const messages = [
    { id: 1, title: '17 YEARS', text: '17 years? Happy Birthday!' },
    { id: 2, title: 'MEMORIES', text: 'We have alot of memories thanks for being a real one' },
    { id: 3, title: 'RESPECT', text: 'Keep being like u are, dont change and grind.' },
    { id: 4, title: 'THIS YEAR', text: 'this will be ur year lock in.' }
  ];

  useEffect(() => {
    if (stage === 'intro') {
      const text = 'KIAN';
      let index = 0;
      const interval = setInterval(() => {
        if (index <= text.length) {
          setTypedText(text.slice(0, index));
          index++;
        } else {
          clearInterval(interval);
        }
      }, 200);
      return () => clearInterval(interval);
    }
  }, [stage]);

  const handleStart = () => {
    setStage('main');
    setShowParticles(true);
  };

  const revealMessage = (id) => {
    if (!revealedMessages.includes(id)) {
      setRevealedMessages([...revealedMessages, id]);
    }
  };

  const handleFinale = () => {
    setStage('finale');
  };

  return (
    <div className="birthday-experience">
      {showParticles && <div className="particles"></div>}
      
      {/* INTRO STAGE */}
      {stage === 'intro' && (
        <div className="stage intro-stage">
          <div className="glitch-container">
            <h1 className="glitch-text" data-text={typedText}>{typedText}</h1>
          </div>
          <div className="intro-date">14.01</div>
          <button className="start-btn" onClick={handleStart}>
            <span>ENTER</span>
          </button>
        </div>
      )}

      {/* MAIN STAGE */}
      {stage === 'main' && (
        <div className="stage main-stage">
          <div className="main-header">
            <h2 className="main-title">HAPPY 17TH KIAN</h2>
            <p className="main-subtitle">From Enes</p>
          </div>
          
          <div className="message-grid">
            {messages.map((msg) => (
              <div 
                key={msg.id}
                className={`message-card ${revealedMessages.includes(msg.id) ? 'revealed' : ''}`}
                onClick={() => revealMessage(msg.id)}
              >
                {!revealedMessages.includes(msg.id) ? (
                  <div className="card-locked">
                    <div className="lock-icon">🔒</div>
                    <div className="card-number">#{msg.id}</div>
                  </div>
                ) : (
                  <div className="card-content">
                    <div className="card-title">{msg.title}</div>
                    <div className="card-text">{msg.text}</div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {revealedMessages.length === messages.length && (
            <button className="finale-trigger" onClick={handleFinale}>
              <span>FINAL MESSAGE</span>
            </button>
          )}
        </div>
      )}

      {/* FINALE STAGE */}
      {stage === 'finale' && (
        <div className="stage finale-stage">
          <div className="finale-content">
            <div className="finale-number">17</div>
            <h1 className="finale-title">HAPPY BIRTHDAY</h1>
            <p className="finale-message">
              Happy Birthday bro, even tho you are almost a grandmpa,
              <br />
              ur still my Best friend
            </p>
            <div className="finale-signature">- Enes</div>
            <div className="finale-date">14.01.2025</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BirthdayCard;