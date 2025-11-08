# 🔧 Troubleshooting Guide

## Common Issues and Solutions

### Issue: ERR_NAME_NOT_RESOLVED Errors

**Problem**: CDN resources (fonts, libraries) not loading due to no internet connection.

**Solution**: ✅ FIXED - All CDN links have been replaced with local files.

### Issue: jQuery is not defined

**Problem**: jQuery not loading or loading after scripts that need it.

**Solution**: ✅ FIXED - jQuery now loads first, and scripts check for jQuery before using it.

### Issue: Syntax Error in main.js

**Problem**: Missing closing parenthesis in throttle function call.

**Solution**: ✅ FIXED - Syntax error corrected.

## Current File Structure

### JavaScript Files (Load Order):
1. `jquery-2.1.0.min.js` - jQuery library (MUST load first)
2. `popper.js` - Bootstrap dependency
3. `bootstrap.min.js` - Bootstrap framework
4. `owl-carousel.js` - Carousel plugin
5. `waypoints.min.js` - Scroll triggers
6. `jquery.counterup.min.js` - Counter animations
7. `isotope.js` - Grid layout
8. `lightbox.js` - Image lightbox
9. `main.js` - Main functionality
10. `foody-custom.js` - Custom dark theme scripts

### CSS Files:
1. `bootstrap.min.css` - Bootstrap styles
2. `owl-carousel.css` - Carousel styles
3. `font-awesome.css` - Icon fonts
4. `foody-style.css` - Main dark theme styles

## Testing Checklist

If you're still experiencing issues:

### 1. Check Browser Console
- Open browser developer tools (F12)
- Check Console tab for errors
- Check Network tab to see which files are loading/failing

### 2. Verify File Paths
- Make sure all files are in the correct folders
- Check that file names match exactly (case-sensitive)
- Verify `assets/js/` and `assets/css/` folders exist

### 3. Clear Browser Cache
- Press Ctrl+F5 (Windows) or Cmd+Shift+R (Mac) to hard refresh
- Or clear browser cache manually

### 4. Check File Permissions
- Make sure files are readable
- Check that images can be accessed

### 5. Test in Different Browser
- Try Chrome, Firefox, Safari, or Edge
- Some features may work differently in different browsers

## If Issues Persist

### Option 1: Use Local Server
Instead of opening `index.html` directly, use a local server:

**Python:**
```bash
python -m http.server 8000
```

**Node.js:**
```bash
npx http-server
```

Then open: `http://localhost:8000`

### Option 2: Check Internet Connection
If you want to use CDN resources:
- Make sure you have an active internet connection
- Check if CDN sites are accessible
- Consider using a VPN if CDNs are blocked

### Option 3: Verify All Files Exist
Check that these files exist:
- `assets/js/jquery-2.1.0.min.js`
- `assets/js/bootstrap.min.js`
- `assets/js/popper.js`
- `assets/css/bootstrap.min.css`
- `assets/css/font-awesome.css`
- `assets/css/foody-style.css`

## Still Having Problems?

1. **Check Browser Console**: Look for specific error messages
2. **Verify jQuery Loads**: Type `jQuery` or `$` in console - should not be undefined
3. **Check Network Tab**: See which files fail to load
4. **Test Minimal Version**: Try commenting out scripts one by one to find the issue

## Quick Fixes

### If jQuery Still Not Loading:
```html
<!-- Add this before other scripts to verify jQuery loads -->
<script>
  window.addEventListener('load', function() {
    if (typeof jQuery === 'undefined') {
      console.error('jQuery failed to load!');
    } else {
      console.log('jQuery loaded successfully:', jQuery.fn.jquery);
    }
  });
</script>
```

### If Fonts Not Loading:
The CSS now includes fallback fonts, so the site will work even without Google Fonts.

### If Icons Not Showing:
Make sure `assets/css/font-awesome.css` is loaded and the font files are in `assets/fonts/`.

---

**Last Updated**: After fixing CDN and jQuery issues
**Status**: ✅ All known issues resolved

