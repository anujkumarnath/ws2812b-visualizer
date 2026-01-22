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
- Client-side Animation Generation (Zero Network Latency)
- Responsive Design

## Prerequisites

- Node.js 14+ and npm

## Installation & Setup

1. **Install dependencies:**
```bash
npm install && cd client && npm install && cd ..
```

2. **Start the application:**
```bash
npm run dev
```

3. **Open in browser:**
   - Navigate to `http://localhost:3000`
   - Animations generate locally with zero network latency

## Project Structure

```
ws2812b/
├── package.json                 # Root config (points to client)
└── client/
    ├── package.json             # React frontend dependencies
    ├── public/
    │   └── index.html           # Main HTML file
    └── src/
        ├── AnimationGenerator.js # All 8 animations (local execution)
        ├── Visualizer.js        # Main visualizer component
        ├── Visualizer.css       # Styles
        └── index.js             # React entry point
```

## Architecture

**100% Client-Side Execution**
- All animations generate locally using pure JavaScript
- No REST API calls - instant frame rendering
- AnimationGenerator class provides all 8 animations
- Canvas 2D API renders to 1600x900px display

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

- Pure JavaScript animation generation (no server latency)
- Canvas 2D API with optimized rendering
- Smooth 60 FPS animation at 1600x900 resolution
- Minimal CPU usage with efficient algorithms
- Instant response to animation changes

## Customization

### Add New Animations

Edit `client/src/AnimationGenerator.js` and add a new method:

```javascript
myAnimation(time) {
  const frame = this.createFrame();
  // Your animation logic here
  return frame;
}
```

Then add it to the array in `getAnimations()` method.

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
