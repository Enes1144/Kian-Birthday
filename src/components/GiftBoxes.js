import React, { useState } from 'react';
import './GiftBoxes.css';

const GiftBoxes = ({ onUnlock }) => {
  const gifts = [
    { id: 'gift1', message: 'May all your dreams come true! 🌠' },
    { id: 'gift2', message: 'You deserve all the happiness! 😊' },
    { id: 'gift3', message: 'Here\'s to another amazing year! 🥳' }
  ];

  const [openedGifts, setOpenedGifts] = useState([]);

  const openGift = (id) => {
    if (!openedGifts.includes(id)) {
      setOpenedGifts([...openedGifts, id]);
      onUnlock(id);
    }
  };

  return (
    <div className="gift-boxes-container">
      <div className="gifts-grid">
        {gifts.map(gift => (
          <div key={gift.id} className="gift-item">
            {!openedGifts.includes(gift.id) ? (
              <div className="gift-box" onClick={() => openGift(gift.id)}>
                <div className="gift-lid"></div>
                <div className="gift-body"></div>
                <div className="gift-ribbon-v"></div>
                <div className="gift-ribbon-h"></div>
                <div className="gift-bow"></div>
              </div>
            ) : (
              <div className="gift-opened">
                <div className="gift-message">{gift.message}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default GiftBoxes;