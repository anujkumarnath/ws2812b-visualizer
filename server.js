const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Serve static files from React build (if it exists)
const buildPath = path.join(__dirname, 'client/build');
if (fs.existsSync(buildPath)) {
  app.use(express.static(buildPath));
}

// Animation frame generation
class AnimationGenerator {
  constructor(width = 160, height = 90) {
    this.width = width;
    this.height = height;
    this.frame = 0;
  }

  createFrame() {
    return new Array(this.height)
      .fill(null)
      .map(() => new Array(this.width).fill({ r: 0, g: 0, b: 0 }));
  }

  rainbow(time) {
    const frame = this.createFrame();
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const hue = ((x + y + time) % this.width) / this.width;
        const rgb = this.hsvToRgb(hue, 1, 1);
        frame[y][x] = rgb;
      }
    }
    return frame;
  }

  breathing(time) {
    const frame = this.createFrame();
    const intensity = Math.sin(time * 0.05) * 0.5 + 0.5;
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        frame[y][x] = {
          r: Math.floor(255 * intensity),
          g: Math.floor(100 * intensity),
          b: Math.floor(200 * intensity)
        };
      }
    }
    return frame;
  }

  fire(time) {
    const frame = this.createFrame();
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const nx = (x + Math.sin(time * 0.02 + y * 0.1) * 5) / this.width;
        const ny = (y - time * 0.1) / this.height;
        const noise = Math.sin(nx * 10) * Math.sin(ny * 10) * 0.5 + 0.5;
        const heat = Math.max(0, (noise - (y / this.height)) * 2);
        
        frame[y][x] = {
          r: Math.floor(heat * 255),
          g: Math.floor(heat * heat * 200),
          b: 0
        };
      }
    }
    return frame;
  }

  starfield(time) {
    const frame = this.createFrame();
    const stars = 50;
    for (let i = 0; i < stars; i++) {
      const x = Math.floor(Math.sin(i * 137.5 + time * 0.02) * this.width / 2 + this.width / 2);
      const y = Math.floor(Math.cos(i * 137.5 + time * 0.015) * this.height / 2 + this.height / 2);
      const brightness = Math.sin(time * 0.1 + i) * 0.5 + 0.5;
      
      if (x >= 0 && x < this.width && y >= 0 && y < this.height) {
        frame[y][x] = {
          r: Math.floor(brightness * 255),
          g: Math.floor(brightness * 200),
          b: Math.floor(brightness * 255)
        };
      }
    }
    return frame;
  }

  waves(time) {
    const frame = this.createFrame();
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const wave1 = Math.sin((x + time) * 0.1) * 0.5 + 0.5;
        const wave2 = Math.sin((y + time * 0.5) * 0.1) * 0.5 + 0.5;
        const intensity = (wave1 + wave2) / 2;
        
        frame[y][x] = {
          r: Math.floor(intensity * 100),
          g: Math.floor(intensity * 150),
          b: Math.floor(intensity * 255)
        };
      }
    }
    return frame;
  }

  matrix(time) {
    const frame = this.createFrame();
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const val = Math.sin(x * 0.5 + time * 0.1 + y * 0.3) * 0.5 + 0.5;
        const decay = Math.cos(y * 0.05 + time * 0.05) * 0.5 + 0.5;
        frame[y][x] = {
          r: 0,
          g: Math.floor(val * 255 * decay),
          b: Math.floor(val * 100 * decay)
        };
      }
    }
    return frame;
  }

  pulse(time) {
    const frame = this.createFrame();
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const dist = Math.sqrt(
          Math.pow(x - this.width / 2, 2) + Math.pow(y - this.height / 2, 2)
        );
        const pulse = Math.sin(dist * 0.05 - time * 0.1) * 0.5 + 0.5;
        const intensity = Math.exp(-dist / (this.width / 4)) * pulse;
        
        frame[y][x] = {
          r: Math.floor(intensity * 255),
          g: Math.floor(intensity * 100),
          b: Math.floor(intensity * 200)
        };
      }
    }
    return frame;
  }

  confetti(time) {
    const frame = this.createFrame();
    const particles = 100;
    for (let i = 0; i < particles; i++) {
      const x = Math.floor((Math.sin(i * 73) * 0.5 + 0.5 + time * 0.1) % this.width);
      const y = Math.floor((Math.cos(i * 97) * 0.5 + 0.5 + time * 0.08) % this.height);
      const hue = (i / particles + time * 0.02) % 1;
      const rgb = this.hsvToRgb(hue, 0.8, 1);
      
      if (x >= 0 && x < this.width && y >= 0 && y < this.height) {
        frame[y][x] = rgb;
      }
    }
    return frame;
  }

  // New animations
  spiral(time) {
    const frame = this.createFrame();
    const centerX = this.width / 2;
    const centerY = this.height / 2;
    
    for (let i = 0; i < 200; i++) {
      const angle = time * 0.02 + i * 0.05;
      const radius = (time * 0.1 + i * 0.3) % Math.max(this.width, this.height);
      const x = Math.floor(centerX + Math.cos(angle) * radius);
      const y = Math.floor(centerY + Math.sin(angle) * radius);
      
      if (x >= 0 && x < this.width && y >= 0 && y < this.height) {
        const hue = (angle / (Math.PI * 2)) % 1;
        frame[y][x] = this.hsvToRgb(hue, 1, 0.8);
      }
    }
    return frame;
  }

  neon(time) {
    const frame = this.createFrame();
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const wave = Math.sin((x + time) * 0.05) * Math.cos((y + time * 0.5) * 0.05);
        const intensity = Math.abs(wave);
        const hue = (x / this.width + time * 0.01) % 1;
        
        frame[y][x] = {
          r: Math.floor(intensity * 255 * Math.sin(hue * Math.PI)),
          g: Math.floor(intensity * 200),
          b: Math.floor(intensity * 255 * Math.cos(hue * Math.PI))
        };
      }
    }
    return frame;
  }

  aurora(time) {
    const frame = this.createFrame();
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const val = Math.sin(x * 0.03 + time * 0.02) * 0.5 + 0.5;
        const verticalWave = Math.sin(y * 0.05 + time * 0.01);
        const intensity = val * (0.5 + verticalWave * 0.5);
        
        frame[y][x] = {
          r: Math.floor(intensity * 150),
          g: Math.floor(intensity * 200),
          b: Math.floor(intensity * 255)
        };
      }
    }
    return frame;
  }

  liquid(time) {
    const frame = this.createFrame();
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const dx = x - this.width / 2;
        const dy = y - this.height / 2;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        const wave = Math.sin(dist * 0.1 - time * 0.05) * Math.cos(time * 0.03);
        const intensity = (wave + 1) / 2;
        const hue = ((Math.atan2(dy, dx) / Math.PI + 1) / 2 + time * 0.01) % 1;
        const rgb = this.hsvToRgb(hue, 0.7, intensity);
        
        frame[y][x] = rgb;
      }
    }
    return frame;
  }

  cascade(time) {
    const frame = this.createFrame();
    const drops = 50;
    
    for (let i = 0; i < drops; i++) {
      const startX = Math.floor((i / drops) * this.width);
      const yPos = Math.floor((time * 0.2 + i * 0.5) % this.height);
      
      for (let trail = 0; trail < 10; trail++) {
        const y = (yPos - trail) % this.height;
        if (y >= 0 && y < this.height) {
          const brightness = 1 - (trail / 10);
          const hue = ((i / drops + time * 0.01) % 1);
          const rgb = this.hsvToRgb(hue, 1, brightness);
          frame[y][startX] = rgb;
        }
      }
    }
    return frame;
  }

  ripple(time) {
    const frame = this.createFrame();
    const centerX = this.width / 2;
    const centerY = this.height / 2;
    
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const dx = x - centerX;
        const dy = y - centerY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        const ripple = Math.sin(dist * 0.1 - time * 0.1) * Math.exp(-dist / (this.width / 3));
        const intensity = Math.max(0, ripple);
        
        frame[y][x] = {
          r: Math.floor(intensity * 255),
          g: Math.floor(intensity * 150),
          b: Math.floor(intensity * 200)
        };
      }
    }
    return frame;
  }

  noise(time) {
    const frame = this.createFrame();
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const value = Math.sin(x * 0.1) * Math.cos(y * 0.1) * Math.sin(time * 0.01);
        const hue = (value + 1) / 2;
        const brightness = Math.abs(value);
        const rgb = this.hsvToRgb(hue, 0.8, brightness);
        frame[y][x] = rgb;
      }
    }
    return frame;
  }

  strobe(time) {
    const frame = this.createFrame();
    const intensity = Math.abs(Math.sin(time * 0.05));
    const color = this.hsvToRgb((time * 0.002) % 1, 1, intensity);
    
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        frame[y][x] = color;
      }
    }
    return frame;
  }

  hsvToRgb(h, s, v) {
    const c = v * s;
    const x = c * (1 - Math.abs((h * 6) % 2 - 1));
    const m = v - c;
    let r, g, b;

    if (h < 1 / 6) [r, g, b] = [c, x, 0];
    else if (h < 2 / 6) [r, g, b] = [x, c, 0];
    else if (h < 3 / 6) [r, g, b] = [0, c, x];
    else if (h < 4 / 6) [r, g, b] = [0, x, c];
    else if (h < 5 / 6) [r, g, b] = [x, 0, c];
    else [r, g, b] = [c, 0, x];

    return {
      r: Math.round((r + m) * 255),
      g: Math.round((g + m) * 255),
      b: Math.round((b + m) * 255)
    };
  }
}

const generator = new AnimationGenerator(160, 90);

app.get('/api/animations', (req, res) => {
  res.json([
    { id: 'rainbow', name: 'Rainbow', description: 'Classic rainbow wave' },
    { id: 'breathing', name: 'Breathing', description: 'Smooth breathing effect' },
    { id: 'fire', name: 'Fire', description: 'Realistic fire effect' },
    { id: 'starfield', name: 'Starfield', description: 'Floating stars' },
    { id: 'waves', name: 'Waves', description: 'Ocean wave effect' },
    { id: 'matrix', name: 'Matrix', description: 'The Matrix code rain' },
    { id: 'pulse', name: 'Pulse', description: 'Radial pulse from center' },
    { id: 'confetti', name: 'Confetti', description: 'Colorful particle burst' },
    { id: 'spiral', name: 'Spiral', description: 'Rotating spiral pattern' },
    { id: 'neon', name: 'Neon', description: 'Neon wave interference' },
    { id: 'aurora', name: 'Aurora', description: 'Northern lights effect' },
    { id: 'liquid', name: 'Liquid', description: 'Liquid metal waves' },
    { id: 'cascade', name: 'Cascade', description: 'Cascading drops' },
    { id: 'ripple', name: 'Ripple', description: 'Water ripple effect' },
    { id: 'noise', name: 'Noise', description: 'Colorful noise pattern' },
    { id: 'strobe', name: 'Strobe', description: 'Color strobing effect' }
  ]);
});

app.get('/api/frame/:animation/:time', (req, res) => {
  const { animation, time } = req.params;
  const t = parseInt(time) || 0;

  if (typeof generator[animation] === 'function') {
    const frame = generator[animation](t);
    res.json({ frame, width: generator.width, height: generator.height });
  } else {
    res.status(404).json({ error: 'Animation not found' });
  }
});

// Serve React app for all other routes (fallback for production)
app.get('*', (req, res) => {
  const buildPath = path.join(__dirname, 'client/build/index.html');
  if (fs.existsSync(buildPath)) {
    res.sendFile(buildPath);
  } else {
    // In development, just send a message
    res.json({ 
      message: 'WS2812B Visualizer API Server',
      status: 'running',
      hint: 'In development, React runs on port 3000. Visit http://localhost:3000'
    });
  }
});

app.listen(PORT, () => {
  console.log(`🎨 WS2812B Visualizer Server running on http://localhost:${PORT}`);
});
