# Testing: tsumugi-website (Black & Gold Static Site)

## Project Overview
Static HTML/CSS luxury website for 紬~tumugi~ (Osaka men's esthetic salon). Single `index.html` file with inline CSS. No build step, no framework.

## Deployment
- **Preview**: Deploy via `deploy` tool (frontend command) pointing to `tsumugi-website/` directory
- **Production**: GitHub Pages on `gh-pages` branch with custom domain (tumugispa.blog)
- **gh-pages branch**: Contains `index.html` + `images/` folder at root level (NOT inside `tsumugi-website/`)
- **CNAME file**: Must exist in gh-pages root with `tumugispa.blog` content

## Testing Checklist

### Mobile Responsive (375×812)
1. Open Chrome DevTools → Toggle device toolbar (Ctrl+Shift+M)
2. Set to 375×812 (iPhone)
3. Verify hero section fills full viewport (min-height: 100vh)
4. Verify hamburger menu icon visible (three lines)
5. Click hamburger → overlay should cover FULL viewport (not clipped)
6. Verify nav links centered, hamburger animates to X
7. Click X → overlay closes
8. Scroll through all sections — no horizontal overflow

### Desktop
1. Verify all 9 sections render without gaps
2. Scroll and verify navbar has blur/dark background (::before pseudo-element)
3. Verify all LINE buttons link to correct placeholder URL
4. Verify YouTube button links to correct URL

### Blog Text
- Verify blog excerpts contain coherent Japanese text
- Watch for garbled/placeholder text that may have been auto-generated incorrectly

## Common CSS Pitfalls

### backdrop-filter Creates Containing Block
- `backdrop-filter` on an element creates a new containing block
- This breaks `position: fixed` children (they resolve against the element, not viewport)
- **Workaround**: Move `backdrop-filter` to a `::before` pseudo-element with `z-index: -1`
- This was the root cause of the mobile menu overlay being clipped to navbar height

### Mobile Hero Full-Screen
- Use `min-height: 100vh` on `.hero` for mobile
- Use `position: absolute` + `height: 100%` on `.hero-image-container` for full-screen image
- Use `padding-top: 60vh` on `.hero-content` to position text below the image area
- Add `position: relative` + `z-index: 2` on `.hero-content` so text appears above image

## Verification Commands
```bash
# Check deployed CSS for hero fix
curl -s <DEPLOYED_URL> | grep -A2 "\.hero { flex-direction"
# Expected: min-height: 100vh (not auto)

# Check backdrop-filter is on ::before, not .navbar
curl -s <DEPLOYED_URL> | grep -B2 "backdrop-filter"
# Expected: appears inside .navbar::before block
```

## Devin Secrets Needed
No secrets required for testing. The site is static HTML/CSS with no backend.
