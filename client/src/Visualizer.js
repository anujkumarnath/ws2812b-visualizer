import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './Visualizer.css';

const Visualizer = () => {
  const canvasRef = useRef(null);
  const [animations, setAnimations] = useState([]);
  const [selectedAnimation, setSelectedAnimation] = useState('rainbow');
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [brightness, setBrightness] = useState(1);
  const timeRef = useRef(0);

  const DISPLAY_WIDTH = 1600;
  const DISPLAY_HEIGHT = 900;
  const LED_WIDTH = 160;
  const LED_HEIGHT = 90;

  // Reset time when animation changes
  useEffect(() => {
    timeRef.current = 0;
  }, [selectedAnimation]);

  useEffect(() => {
    axios.get('/api/animations').then(res => {
      setAnimations(res.data);
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animationId;
    let abortController = new AbortController();
    const currentAnimationRef = { animation: selectedAnimation };

    const animate = async () => {
      if (isPlaying) {
        try {
          const response = await axios.get(
            `/api/frame/${selectedAnimation}/${Math.floor(timeRef.current)}`,
            { signal: abortController.signal }
          );
          
          // Only render if this is still the current animation
          if (currentAnimationRef.animation !== selectedAnimation) {
            return;
          }
          
          const { frame, width, height } = response.data;

          // Clear canvas with black
          ctx.fillStyle = '#000000';
          ctx.fillRect(0, 0, DISPLAY_WIDTH, DISPLAY_HEIGHT);

          // Draw LEDs
          const ledWidth = DISPLAY_WIDTH / width;
          const ledHeight = DISPLAY_HEIGHT / height;
          const gap = 0.5;

          // Disable shadow for faster rendering
          ctx.shadowBlur = 0;
          
          for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
              const pixel = frame[y][x];
              if (!pixel) continue;
              
              const r = Math.max(0, Math.min(255, Math.floor(pixel.r * brightness)));
              const g = Math.max(0, Math.min(255, Math.floor(pixel.g * brightness)));
              const b = Math.max(0, Math.min(255, Math.floor(pixel.b * brightness)));

              // Skip black pixels for performance
              if (r === 0 && g === 0 && b === 0) continue;

              ctx.fillStyle = `rgb(${r},${g},${b})`;
              ctx.fillRect(
                Math.round(x * ledWidth + gap),
                Math.round(y * ledHeight + gap),
                Math.round(ledWidth - gap * 2),
                Math.round(ledHeight - gap * 2)
              );
            }
          }

          timeRef.current += speed;
        } catch (error) {
          if (error.code !== 'ERR_CANCELED') {
            console.error('Error fetching frame:', error);
          }
        }
      } else {
        // Draw black when paused
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, DISPLAY_WIDTH, DISPLAY_HEIGHT);
      }
      
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
      abortController.abort();
    };
  }, [selectedAnimation, isPlaying, speed, brightness]);

  return (
    <div className="visualizer-container">
      <header className="header">
        <h1>✨ WS2812B Matrix Visualizer</h1>
        <p>Beautiful LED Animation Presets</p>
      </header>

      <div className="main-content">
        <div className="canvas-wrapper">
          <canvas
            ref={canvasRef}
            width={DISPLAY_WIDTH}
            height={DISPLAY_HEIGHT}
            className="led-canvas"
          />
        </div>

        <div className="controls-panel">
          <div className="control-section">
            <h2>Animation</h2>
            <div className="animation-grid">
              {animations.map(anim => (
                <button
                  key={anim.id}
                  className={`animation-btn ${selectedAnimation === anim.id ? 'active' : ''}`}
                  onClick={() => setSelectedAnimation(anim.id)}
                  title={anim.description}
                >
                  <span className="anim-name">{anim.name}</span>
                  <span className="anim-desc">{anim.description}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="control-section">
            <h2>Controls</h2>
            <div className="control-group">
              <button
                className={`play-btn ${isPlaying ? 'playing' : ''}`}
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? '⏸ Pause' : '▶ Play'}
              </button>
            </div>

            <div className="slider-group">
              <label>
                <span>Speed</span>
                <input
                  type="range"
                  min="0.1"
                  max="3"
                  step="0.1"
                  value={speed}
                  onChange={e => setSpeed(parseFloat(e.target.value))}
                />
                <span className="value">{speed.toFixed(1)}x</span>
              </label>
            </div>

            <div className="slider-group">
              <label>
                <span>Brightness</span>
                <input
                  type="range"
                  min="0.1"
                  max="1"
                  step="0.05"
                  value={brightness}
                  onChange={e => setBrightness(parseFloat(e.target.value))}
                />
                <span className="value">{Math.floor(brightness * 100)}%</span>
              </label>
            </div>
          </div>

          <div className="info-section">
            <h3>Matrix Info</h3>
            <p><strong>Resolution:</strong> {LED_WIDTH}x{LED_HEIGHT} LEDs</p>
            <p><strong>Display:</strong> {DISPLAY_WIDTH}x{DISPLAY_HEIGHT}px</p>
            <p><strong>Animation:</strong> {selectedAnimation.charAt(0).toUpperCase() + selectedAnimation.slice(1)}</p>
          </div>
        </div>
      </div>

      <footer className="footer">
        <p>🎨 Powered by WS2812B LED Technology | Real-time Animation Engine</p>
      </footer>
    </div>
  );
};

export default Visualizer;
