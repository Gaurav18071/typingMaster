# Custom Sound Guide for Flapboard

## 🎵 How to Use Your Own Audio Files

Your Flapboard app now supports **custom audio files**! You can replace the synthesized keyboard sounds with any MP3, WAV, or OGG audio file.

---

## 📁 Quick Start

### 1. **Add Your Audio Files**

Place your audio files in the `public/sounds/` directory with these exact names:

```
flapboard/
└── public/
    └── sounds/
        ├── keypress.mp3    ← Typing sound (each keystroke)
        └── error.mp3       ← Error/mistake sound
```

### 2. **Refresh Your Browser**

The sounds will load automatically when the app starts!

### 3. **That's It!**

Start typing and hear your custom sounds.

---

## 🎹 Sound Recommendations

### **For Typing Sounds (`keypress.mp3`):**
- **Duration:** 50-200ms (short and snappy)
- **Type:** Mechanical keyboard clicks, typewriter sounds, or any percussive sound
- **Volume:** Moderate (not too loud)
- **Examples:**
  - Cherry MX Blue switch click
  - Typewriter key strike
  - Wood block tap
  - Satisfying "clack" sounds

### **For Error Sounds (`error.mp3`):**
- **Duration:** 100-300ms
- **Type:** Buzzer, beep, or error tone (distinct from typing sound)
- **Volume:** Slightly louder than typing sound
- **Examples:**
  - Error beep
  - Buzzer sound
  - Wrong answer sound
  - Negative feedback tone

---

## 🔊 Supported Audio Formats

| Format | Quality | File Size | Compatibility |
|--------|---------|-----------|---------------|
| **MP3** | Good | Small | ✅ Recommended (works everywhere) |
| **WAV** | Excellent | Large | ✅ Best quality |
| **OGG** | Good | Medium | ✅ Good compression |

---

## 🌐 Where to Find Free Sounds

### **1. Freesound.org** ⭐ Recommended
- URL: https://freesound.org
- Search terms: "mechanical keyboard", "typewriter", "key click"
- Free account required (quick signup)

### **2. Mixkit**
- URL: https://mixkit.co/free-sound-effects
- No account needed
- High quality, royalty-free

### **3. Zapsplat**
- URL: https://www.zapsplat.com
- Large library
- Free with attribution (check license)

### **4. BBC Sound Effects**
- URL: https://sound-effects.bbcrewind.co.uk
- Professional archive
- Free for personal use

### **5. YouTube Audio Library**
- Access via YouTube Studio
- Search for sound effects
- Completely free

---

## 🛠️ Audio Editing Tips

### **Trim Your Audio:**
1. Use **Audacity** (free) or any audio editor
2. Remove silence at the beginning and end
3. Keep only the "attack" (the initial sound)

### **Normalize Volume:**
1. Aim for -6dB to -3dB peak volume
2. This prevents distortion and ensures consistent volume

### **Convert Format:**
```bash
# Using FFmpeg (free tool)
ffmpeg -i input.wav -b:a 128k keypress.mp3
```

### **Recommended Tools:**
- **Audacity** (Free) - https://www.audacityteam.org
- **FFmpeg** (Free) - https://ffmpeg.org
- **Online converters** - search "audio converter online"

---

## 🎨 Sound Presets You Can Try

### **Classic Mechanical Keyboards:**
- Cherry MX Blue (clicky)
- Cherry MX Brown (tactile)
- Kailh Box White

### **Vintage Typewriters:**
- IBM Selectric
- Royal Typewriter
- Remington

### **Creative/Fun:**
- Bubble pop
- Wood block
- Coin drop
- Snap/click sounds

---

## 🔧 Technical Details

### **How It Works:**

1. When the app loads, it checks for audio files in `/sounds/`
2. If found, they're loaded into memory (cached)
3. When you type, it plays the loaded audio
4. If no files are found, it uses the **synthesized sound** (fallback)

### **Code Location:**

The sound system is in `flapboard/lib/sound.ts`

Key functions:
- `preloadSounds()` - Loads audio files on app start
- `playClack()` - Plays typing sound (custom or synthesized)
- `playError()` - Plays error sound (custom or synthesized)

### **Performance:**

- Audio files are loaded once and cached
- Each keystroke uses minimal CPU
- Slight pitch/volume variation adds realism
- No network requests after initial load

---

## 🐛 Troubleshooting

### **Sound not playing?**

1. Check the file names are **exactly**: `keypress.mp3` and `error.mp3`
2. Check files are in `public/sounds/` directory
3. Refresh your browser (Ctrl+F5 or Cmd+Shift+R)
4. Check browser console for errors (F12)
5. Make sure sound is enabled in the app (sound toggle button)

### **Sound is too quiet/loud?**

Edit the volume in `flapboard/lib/sound.ts`:

```typescript
gainNode.gain.value = 0.8  // Change this (0.0 to 1.0)
```

### **Want multiple sound variations?**

You can extend the code to randomly pick from multiple files:
- `keypress1.mp3`, `keypress2.mp3`, `keypress3.mp3`

---

## 🎯 Examples

### **Example 1: Classic Typewriter**

Download a typewriter sound and name it `keypress.mp3`

**Result:** Each keystroke sounds like an old-school typewriter!

### **Example 2: Gaming Keyboard**

Use a Cherry MX Blue recording

**Result:** Satisfying clicky mechanical keyboard feel

### **Example 3: Silent/Soft**

Use a soft "tap" or gentle click

**Result:** Quieter, less distracting typing experience

---

## 💡 Pro Tips

1. **Use short sounds** - Long sounds overlap and sound messy
2. **Add slight variations** - The code already does this automatically
3. **Match error sound** - Make sure it's clearly different from typing
4. **Test at high WPM** - Sounds should work at fast typing speeds
5. **Consider your audience** - Some sounds may be annoying to others nearby

---

## 📝 Summary

✅ **Place audio files** in `public/sounds/`  
✅ **Name them** `keypress.mp3` and `error.mp3`  
✅ **Refresh** browser  
✅ **Start typing** and enjoy!

**Fallback:** If no files are found, the app uses the synthesized mechanical keyboard sound (already implemented).

---

## 🤝 Need Help?

If the sounds aren't working, check:
1. File location: `flapboard/public/sounds/`
2. File names: exactly `keypress.mp3` and `error.mp3`
3. Browser console (F12) for error messages

Happy typing! 🎹
