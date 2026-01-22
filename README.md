# WS2812B Matrix Visualizer 🎨

A beautiful, real-time LED matrix visualizer for WS2812B addressable LEDs with stunning preset animations.

## Features

✨ **8 Beautiful Preset Animations:**
- **Rainbow** - Classic rainbow wave effect
- **Breathing** - Smooth pulsing effect
- **Fire** - Realistic fire simulation
- **Starfield** - Floating stars in space
- **Waves** - Ocean-like wave patterns
- **Matrix** - The Matrix code rain effect
- **Pulse** - Radial pulse from center
- **Confetti** - Colorful particle burst

🎛️ **Interactive Controls:**
- Animation preset selection
- Play/Pause functionality
- Speed adjustment (0.1x to 3x)
- Brightness control (10% to 100%)
- Real-time information display

🖥️ **Technical Specs:**
- 160x90 LED Matrix (14,400 LEDs)
- 1600x900px Display Resolution
- 60 FPS Animation Engine
- Real-time WebGL Rendering
- Responsive Design

## Prerequisites

- Node.js 14+ and npm

## Installation & Setup

1. **Navigate to the project directory:**
```bash
cd ws2812b-visualizer
```

2. **Install dependencies:**
```bash
npm install
cd client && npm install && cd ..
```

3. **Start the application:**

   **Option A: Development Mode (Client & Server separately)**
   ```bash
   npm run dev
   ```

   **Option B: Production Mode (Server only)**
   ```bash
   npm install --production
   npm start
   ```

4. **Open in browser:**
   - Navigate to `http://localhost:3001`
   - The application will automatically start the visualizer

## Project Structure

```
ws2812b/
├── server.js                    # Express backend with animation engine
├── package.json                 # Root dependencies
└── client/
    ├── package.json             # React frontend dependencies
    ├── public/
    │   └── index.html           # Main HTML file
    └── src/
        ├── App.js               # Main React component
        ├── App.css              # Global styles
        ├── Visualizer.js        # Visualizer component
        ├── Visualizer.css       # Visualizer styles
        └── index.js             # React entry point
```

## API Endpoints

### Get Available Animations
```
GET /api/animations
```
Returns list of all available animations with descriptions.

### Get Animation Frame
```
GET /api/frame/:animation/:time
```
- `animation` - Animation name (e.g., 'rainbow', 'fire')
- `time` - Frame time index

Returns RGB frame data for the LED matrix.

## Animation Details

### Technical Implementation

Each animation is generated algorithmically:

- **Rainbow**: Uses HSV color space with position-based hue
- **Breathing**: Sine wave amplitude modulation
- **Fire**: Perlin noise simulation with heat gradient
- **Starfield**: 2D sine/cosine positioning with brightness modulation
- **Waves**: Dual sine wave interference pattern
- **Matrix**: Digital rain effect with decay
- **Pulse**: Distance-based radial expansion
- **Confetti**: Pseudo-random particle generation
- **Spiral**: Rotating spiral with rainbow colors
- **Neon**: Wave interference patterns
- **Aurora**: Northern lights simulation
- **Liquid**: Radial liquid metal effect
- **Cascade**: Falling particle trails
- **Ripple**: Expanding radial ripples
- **Noise**: Perlin noise patterns
- **Strobe**: Color flashing effect

## Performance

- Backend processes frame generation in real-time
- Frontend uses Canvas 2D API with optimized rendering
- Smooth 60 FPS animation at 1600x900 resolution
- Minimal CPU usage with efficient algorithms

## Customization

### Add New Animations

Edit `server.js` and add a new method to the `AnimationGenerator` class:

```javascript
myAnimation(time) {
  const frame = this.createFrame();
  // Your animation logic here
  return frame;
}
```

Then add it to the animations list in the `/api/animations` endpoint.

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT License - Feel free to use for personal or commercial projects.

## Note

Vibe coded - creative visualization project built for fun.

---

**Enjoy the beautiful light shows! 🌈✨**
