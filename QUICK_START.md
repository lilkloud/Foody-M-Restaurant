# 🚀 Quick Start Guide

## How to View the Website

### Option 1: Direct Opening (Simple)
1. Navigate to the project folder
2. Double-click `index.html`
3. Website opens in your default browser

### Option 2: Local Server (Recommended)
**Why use a local server?** Some features work better with a server (like smooth scrolling and certain animations).

#### Using Python (if installed):
```bash
# Navigate to project folder
cd path/to/fuddykloud

# Python 3
python -m http.server 8000

# Then open: http://localhost:8000
```

#### Using Node.js (if installed):
```bash
# Install http-server globally (one time)
npm install -g http-server

# Navigate to project folder
cd path/to/fuddykloud

# Start server
http-server

# Then open the URL shown (usually http://localhost:8080)
```

#### Using VS Code:
1. Install "Live Server" extension
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 📋 Quick Test Checklist

Before presenting to client, quickly test:

- [ ] Open the website in a browser
- [ ] Click all navigation links - do they scroll smoothly?
- [ ] Try the mobile menu (resize browser to mobile size)
- [ ] Click menu tabs (Starters, Main Course, Desserts, Drinks)
- [ ] Hover over menu items - do they highlight?
- [ ] Click gallery images - does lightbox open?
- [ ] Scroll down - does back-to-top button appear?
- [ ] Fill out contact form - does validation work?
- [ ] Check on mobile device or mobile view
- [ ] All images load correctly

## 🎯 Key Sections to Show Client

1. **Hero Section** - First impression with animated text
2. **About Section** - Restaurant story and features
3. **Menu Section** - Show tabbed menu with different categories
4. **Chefs Section** - Team showcase
5. **Gallery Section** - Food photos with lightbox
6. **Contact Section** - Contact form and information

## 💡 Tips for Presentation

1. **Start with Desktop View**: Show the full experience first
2. **Then Show Mobile**: Demonstrate responsiveness
3. **Highlight Interactions**: Show hover effects and animations
4. **Test Gallery**: Click on images to show lightbox
5. **Show Menu Tabs**: Switch between different menu categories
6. **Demonstrate Smooth Scrolling**: Click navigation links

## 🔧 Common Issues & Solutions

### Images Not Loading?
- Check that all images are in `assets/images/` folder
- Verify image file names match exactly (case-sensitive)

### Animations Not Working?
- Make sure JavaScript files are loading
- Check browser console for errors (F12)
- Try refreshing the page

### Styles Not Applying?
- Clear browser cache (Ctrl+F5 or Cmd+Shift+R)
- Check that `foody-style.css` is in `assets/css/` folder

### Mobile Menu Not Working?
- Make sure `foody-custom.js` is loaded
- Check browser console for JavaScript errors

## 📱 Testing on Mobile

1. **Chrome DevTools**:
   - Press F12
   - Click device toolbar icon
   - Select device or custom size

2. **Actual Mobile Device**:
   - Upload to a server
   - Or use ngrok/tunneling service
   - Or connect phone to same network and use local IP

## ✅ Ready to Present!

If all tests pass, you're ready to present to your client!

---

**Need Help?** Check the README.md for more detailed information.

