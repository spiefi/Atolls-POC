# Dialog Component Controls

## Preview URL
http://localhost:3000

## Expected Behavior

### ✅ visible
- **true**: Dialog is shown
- **false**: Dialog is hidden (entire overlay disappears)

### ✅ size
- **Large**: `maxWidth: 920px`
- **Medium**: `maxWidth: 600px`  
- **Small**: `maxWidth: 424px`

### ✅ padding
Uses `Boolean/Padding` collection with modes: `On` / `Off`

**Controls**: `padding/dialog/paddingLeft/{size}` and `padding/dialog/paddingRight/{size}` where size is large/medium/small

- **On (true)**: Content has 24px left/right padding
- **Off (false)**: Content has 0px left/right padding

**Visual check**: The red dashed placeholder box should move closer to the edges when padding is Off.

### ✅ showClose
Uses `Dialog/Close` collection with modes: `True` / `False`

**Controls**: 
- Close button visibility
- Header right padding (`dialog/header/padding/right1`)
  - `True`: 64px (makes room for button)
  - `False`: 24px (normal padding)

- **true**: Close button (✕) appears in top-right corner
- **false**: Close button disappears, header padding adjusts

### ✅ showHeader
Uses `Dialog/Header` collection with modes: `True` / `False`

**Controls**: 
- Header visibility
- Top spacer (`dialog/topSpacer`)
  - `True`: 0px (header takes up space)
  - `False`: 24px (spacer replaces header)

- **true**: Header with title and divider appears
- **false**: Header disappears, 24px top spacing added

### ✅ showFooter
Uses `Dialog/Footer` collection with modes: `True` / `False`

**Controls**: 
- Footer visibility
- Bottom spacer (`dialog/bottomSpacer`)
  - `True`: 0px (footer takes up space)
  - `False`: 24px (spacer replaces footer)

- **true**: Footer with Cancel/Submit buttons appears
- **false**: Footer disappears, 24px bottom spacing added

### ✅ title
- Changes the text in the dialog header

## Figma Variables Used

### Collections
1. `Dialog/Size` → Large, Medium, Small
2. `Boolean/Padding` → On, Off
3. `Dialog/Close` → True, False
4. `Dialog/Header` → True, False
5. `Dialog/Footer` → True, False

### Variables
- `dialog/maxWidht` (typo in Figma)
- `padding/dialog/paddingLeft/large` (Boolean/Padding collection)
- `padding/dialog/paddingLeft/medium` (Boolean/Padding collection)
- `padding/dialog/paddingLeft/small` (Boolean/Padding collection)
- `padding/dialog/paddingRight/large` (Boolean/Padding collection)
- `padding/dialog/paddingRight/medium` (Boolean/Padding collection)
- `padding/dialog/paddingRight/small` (Boolean/Padding collection)
- `dialog/topSpacer`
- `dialog/bottomSpacer`
- `dialog/header/padding/right1`
- `dialog/overlay/paddingTop`
- `dialog/overlay/paddingBottom`
- `dialog/overlay/paddingRight`
- `dialog/background`
- `dialog/radius`

## Components Used

- **Dialog** (main container)
- **DialogHeader** (title + divider)
- **DialogFooter** (button group)
- **Button** (Cancel, Submit)
- **IconButton** (close button)
- **XCloseIcon** (X SVG icon)

## Troubleshooting

If something doesn't work:

1. **Check browser console** (F12 → Console) for errors
2. **Check webpack is running** - preview should hot reload on file changes
3. **Verify Figma variables** - check `src/Nalu Variables library-variables-full.json`
4. **Test variable resolver** - check `src/figma-variables-resolver.js`

## Running the Preview

```bash
npm run preview
```

Opens at http://localhost:3000 with hot reload enabled.

