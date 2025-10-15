# 🎯 ProSense - PUBG Mobile Sensitivity Calculator

A professional sensitivity settings optimizer for PUBG Mobile players. Generate personalized sensitivity configurations based on your playstyle, skill level, and device type.

## ✨ Features

### Complete Sensitivity Coverage
- **Camera Sensitivity** (3 settings)
- **ADS Sensitivity** (7 scope types)
- **Gyroscope Sensitivity** (8 settings)
- **ADS Gyroscope Sensitivity** (7 settings)
- **Total: 25 customizable settings**

### Smart Calculation System
- **6 Playstyles**: All-Rounder, Rusher, Sniper, Aggressive, Defensive, Scout
- **4 Skill Levels**: Beginner, Intermediate, Advanced, Professional
- **2 Device Types**: Phone and Tablet optimizations
- **Dynamic Variance**: Each generation is unique but optimized

### Beautiful UI
- Animated gradient background
- Particle system visualization
- Glass morphism design
- Smooth animations and transitions
- Fully responsive layout

### Export & Share
- Export settings to text file
- Share via native share API
- Copy to clipboard
- Professional formatting

## 🚀 How to Use

1. **Open `index.html`** in your web browser
2. **Select your preferences**:
   - Playstyle (how you play)
   - Skill level (your experience)
   - Device type (phone or tablet)
   - Gyroscope (enable if you use it)
3. **Click "Generate Settings"**
4. **Apply in PUBG Mobile**:
   - Go to Settings → Sensitivity
   - Match each value from ProSense
5. **Test in Training Mode**
6. **Fine-tune** ±5 points as needed

## 📊 Sensitivity Breakdown

### Camera Sensitivity (Free Look)
Controls camera movement when not aiming:
- TPP No Scope (280-420)
- TPP Camera (350-420)
- Parachuting (350-420)

### ADS Sensitivity (Scopes)
Controls aim when using scopes:
- No Scope ADS (75-105)
- Red Dot / Holo (38-55)
- 2× Scope (25-32)
- 3× Scope (18-24)
- 4× Scope (12-16)
- 6× Scope (10-13)
- 8× Scope (8-11)

### Gyroscope (if enabled)
Device tilt sensitivity for all scopes

### ADS Gyroscope (if enabled)
Separate gyro settings for ADS mode

## 🎮 Playstyle Guide

- **All-Rounder**: Balanced for all situations
- **Rusher**: High sensitivity for aggressive play
- **Sniper**: Low sensitivity for precision
- **Aggressive**: Maximum sensitivity for fast reactions
- **Defensive**: Controlled sensitivity for stability
- **Scout**: Mobile playstyle with adaptability

## 💡 Pro Tips

### For Beginners
- Start with "All-Rounder" + "Beginner"
- Disable gyroscope initially
- Practice in Training Mode for 15-20 minutes

### For Advanced Players
- Try "Aggressive" or "Rusher" playstyles
- Enable gyroscope for better control
- Fine-tune each scope individually

### Optimization
- **Camera**: High for scanning
- **Close scopes**: Medium for tracking
- **Long scopes**: Low for precision

## 🛠️ Technical Details

### Calculation Formula
```
Final Value = Base Value × Skill Multiplier × Device Multiplier × Random Variance
```

### Skill Multipliers
- Beginner: 0.75×
- Intermediate: 1.0×
- Advanced: 1.15×
- Professional: 1.3×

### Device Multipliers
- Phone: 1.0×
- Tablet: 0.85× (larger screen adjustment)

### Random Variance
- Camera: ±5%
- ADS: ±7.5%
- Gyroscope: ±6%

## 📱 Browser Compatibility

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers

## 🎨 Customization

You can customize the colors in `styles.css`:

```css
:root {
    --primary-color: #00ff88;
    --secondary-color: #00d4ff;
    --accent-color: #ff6b00;
}
```

## 📄 Files Structure

```
senci/
├── index.html          # Main HTML file
├── styles.css          # Styling and animations
├── script.js           # Sensitivity calculator logic
├── particles.js        # Particle background animation
└── README.md          # This file
```

## 🔧 Installation

No installation required! Just:
1. Download all files
2. Keep them in the same folder
3. Open `index.html` in a browser

## 📝 License

Free to use for personal gaming purposes.

## 🎯 Version

ProSense v2.0 (2025)

---

**Made with ❤️ for PUBG Mobile players**

Good luck and happy gaming! 🎮
