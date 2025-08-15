
# 🎮 Chilla Dash

**Dodge the stress. Collect the chill.**

Chilla Dash is a minimalist endless runner game built with [Phaser.js](https://phaser.io), created by [Beaverly®](https://beaverlyai.com) — the AI-powered wealth co-pilot that works for you while you chill.

---

## 🐾 Game Concept
You control **Chilla**, Beaverly's mascot, as they run through a world full of financial stress — bills, red charts, alarm clocks, and angry bears. Your job? Dodge the stress and collect as much "chill" as possible — coins, hammocks, iced drinks, and green charts.

**While you're chilling here, Chilla is working for you out there.™**

---

## 🎯 Gameplay
- **Jump** over or **slide** under obstacles
- Collect chill items to boost your score (+10 points each)
- Speed gradually increases — how long can you last?
- Save and beat your **high score** (stored locally)

---

## 🎮 Controls
- **Desktop:**  
  - Spacebar → Jump  
  - Down Arrow → Slide
- **Mobile:**  
  - Tap → Jump  
  - Swipe Down → Slide

---

## 🖌 Brand Style
- **Colors:** Black, white, greys with teal (#2CC2A3) and gold (#F5C542) accents
- **Mood:** Relaxed, premium, minimalist
- **Audio:** Calm lo-fi background loop, soft chimes, gentle thud for collisions

---

## 🚀 Running the Game

### Local Development
1. Clone this repository
2. Open `index.html` in a modern web browser
3. The game runs entirely in the browser - no build process required!

### On Replit
1. Import this repository to Replit
2. Configure the run command to serve the files:
   ```
   python -m http.server 5000
   ```
3. Click Run to start the development server
4. The game will be accessible at your Repl's URL

### GitHub Pages Deployment
1. Go to your repository Settings → Pages
2. Select "Deploy from a branch"
3. Choose "main" branch and "/ (root)" folder
4. Your game will be live at: `https://yourusername.github.io/chilla-dash/`

---

## 🛠 Development

### Built With
- **Phaser.js 3.70.0** — HTML5 game framework
- Vanilla HTML/CSS/JavaScript
- No build process required

### File Structure
```
chilla-dash/
├── index.html              # Game entry point
├── game.js                 # Main Phaser.js game logic
├── assets/                 # Game assets folder
│   ├── placeholder-assets.md  # Asset requirements guide
│   └── sounds/             # Audio files
├── README.md               # This file
└── LICENSE                 # MIT License
```

### Adding Real Assets
1. Replace placeholder graphics with actual assets according to `assets/placeholder-assets.md`
2. Ensure file names match exactly
3. Follow the recommended dimensions and style guide
4. Test on both desktop and mobile devices

### Customization
The game code is well-commented and modular. Key areas for customization:
- **Difficulty progression**: Modify `increaseDifficulty()` method
- **Spawn rates**: Adjust timer delays in `setupTimers()`
- **Scoring system**: Update point values in `collectItem()`
- **Visual styling**: Modify the placeholder asset creation methods

---

## 📱 Mobile Optimization
- Responsive scaling for all screen sizes
- Touch controls with swipe detection
- Optimized performance for mobile browsers
- Can be added to home screen as a PWA

---

## 🎵 Audio
Audio files are referenced but not included. Add these files to `assets/sounds/`:
- `bg-lofi.mp3` - Background music loop
- `collect-chime.mp3` - Item collection sound
- `hit-thud.mp3` - Obstacle collision sound

---

## 📄 License
MIT License - Feel free to use, modify, and distribute!

---

## 🤝 Contributing
Contributions welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ by the Beaverly team
