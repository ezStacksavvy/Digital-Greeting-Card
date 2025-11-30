# 💝 Greeting Card Customization Guide

## How to Customize Your Messages

### Edit the Message Content
Open `/app/frontend/src/components/GreetingCard.jsx` and find the `pages` array (around line 91):

```javascript
const pages = [
  {
    title: "The Beginning",
    content: "Your custom message here..."
  },
  {
    title: "What You Mean to Me",
    content: "Your custom message here..."
  },
  {
    title: "Our Memories",
    content: "Your custom message here...",
    showGallery: true
  },
  {
    title: "Forever & Always",
    content: "Your custom message here...",
    signature: true
  }
];
```

### Change the Envelope Text
Find line 125 in the same file:
```javascript
<h2>To My Love</h2>
<p>Himanshi</p>
<div className="envelope-subtitle">A Special Message Just For You</div>
```

### Update the Signature
Find line 189:
```javascript
<p className="signature">With all my love,</p>
<p className="signature-name">Forever Yours</p>
```

## How to Add Your Music

### Option 1: Use a Local Audio File
1. Add your audio file to `/app/frontend/public/` folder (e.g., `romantic-song.mp3`)
2. In `/app/frontend/src/components/GreetingCard.jsx` (line 17), add:
```javascript
audio.src = '/romantic-song.mp3';
```

### Option 2: Use a URL
```javascript
audio.src = 'https://your-audio-url.com/song.mp3';
```

## Upload Photos to Gallery
- Click on any of the 6 photo slots in the "Our Memories" page
- Select photos from your device
- Photos are stored in browser (will reset on page refresh)
- Click on photos to view them in full screen

## Features Overview

### ✨ Interactive Elements
- **Click to Open**: Opens the envelope with 3D animation
- **Rose Petals**: Fall when card opens
- **Floating Hearts**: Appear when changing pages
- **Music Control**: Toggle background music on/off
- **Restart Button**: Return to envelope view anytime
- **Page Navigation**: Use arrows or dots to navigate
- **Photo Gallery**: Upload and view your special memories

### 🎨 Customizable Colors
Edit `/app/frontend/src/components/GreetingCard.css` to change colors:
- Line 31: Envelope gradient colors
- Line 80: Button colors
- Line 211: Card background colors
- Line 271: Text colors

### 📱 Mobile Friendly
The card automatically adjusts to work beautifully on phones and tablets!

## Tips for Best Experience
1. Use .mp3 format for audio (small file size, around 1-2MB)
2. Use high-quality photos (but not too large - under 2MB each)
3. Keep messages heartfelt but concise for best visual appeal
4. Test on mobile devices to ensure it looks great everywhere

---

Made with ❤️ for Himanshi
