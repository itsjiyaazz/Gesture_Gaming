import React from 'react';
import './Home.css';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/game');
  };

  return (
    <div className="home-container">
      <h1 className="main-title">Welcome to Hand-Gesture Gaming Project</h1>
      <p className="description">
        Control a 3D character in Unity using hand gestures through your laptop webcam.
      </p>

      <button className="play-button" onClick={handleClick}>
        Play Now
      </button>

      <h2 className="gestures-title">Gestures</h2>

      <div className="gestures-grid">
        <div className="gesture-box">👍 <span>Jump</span></div>
        <div className="gesture-box">👎 <span>Crouch</span></div>
        <div className="gesture-box">✌️ <span>Start</span></div>
        <div className="gesture-box">✋ <span>Stop</span></div>
        <div className="gesture-box">🫱 <span>Right</span></div>
        <div className="gesture-box">🫲 <span>Left</span></div>
      </div>
    </div>
  );
};

export default Home;

