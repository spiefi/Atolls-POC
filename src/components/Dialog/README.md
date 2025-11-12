# Dialog Component

A pixel-perfect Dialog component built using React Native and the Figma variables resolver. This component is a higher-level component that uses existing atoms and molecules (DialogHeader, DialogFooter, IconButton, Button, Divider) to create a complete dialog experience.

## Features

- **Pixel-perfect implementation** using Figma design tokens via `figma-variables-resolver.js`
- **Mode-based styling** with support for different sizes, padding, and visibility options
- **Composable design** using existing sub-components
- **No custom CSS** - all styling is derived from Figma variables
- **Fully typed** with TypeScript interfaces

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `visible` | `boolean` | `true` | Whether the dialog is visible |
| `size` | `'Large' \| 'Medium' \| 'Small'` | `'Large'` | Dialog size (affects max width and spacing) |
| `padding` | `boolean` | `true` | Whether to show padding around the dialog |
| `showClose` | `boolean` | `true` | Whether to show the close button in the top-right |
| `showHeader` | `boolean` | `true` | Whether to show the header section |
| `showFooter` | `boolean` | `true` | Whether to show the footer section |
| `title` | `string` | `'Dialog Title'` | Title text displayed in the header |
| `children` | `ReactNode` | - | Content to display in the dialog body |
| `footer` | `ReactNode` | - | Footer content (typically buttons) |
| `onClose` | `() => void` | - | Callback when close button is pressed |

## Modes (Figma Variables)

The Dialog component uses the following mode configuration for the Figma variables resolver:

- **Dialog/Size**: `'Large'`, `'Medium'`, `'Small'`
- **Boolean/Padding**: `'On'`, `'Off'`
- **Dialog/Close**: `'True'`, `'False'`
- **Dialog/Footer**: `'True'`, `'False'`
- **Dialog/Header**: `'True'`, `'False'`

## Figma Variables Used

The component automatically resolves design tokens from Figma:

### Overlay
- `dialog/overlay/paddingTop`
- `dialog/overlay/paddingBottom`
- `dialog/overlay/paddingLeft`
- `dialog/overlay/paddingRight`

### Container
- `dialog/background/fill`
- `dialog/radius`
- `dialog/maxWidth`
- `dialog/topSpacer/height`
- `dialog/bottomSpacer/height`

### Content Padding (Boolean/Padding collection)
- `padding/dialog/paddingLeft/large` - 24px when On, 0px when Off
- `padding/dialog/paddingLeft/medium` - 24px when On, 0px when Off
- `padding/dialog/paddingLeft/small` - 24px when On, 0px when Off
- `padding/dialog/paddingRight/large` - 24px when On, 0px when Off
- `padding/dialog/paddingRight/medium` - 24px when On, 0px when Off
- `padding/dialog/paddingRight/small` - 24px when On, 0px when Off

### Shadow
- `shadow/md/layer-0/offset-x`, `offset-y`, `blur`, `spread`, `color`
- `shadow/md/layer-1/offset-x`, `offset-y`, `blur`, `spread`, `color`

## Usage

### Basic Usage

```tsx
import { Dialog, Button } from '../components';

function MyApp() {
  const [dialogVisible, setDialogVisible] = React.useState(false);

  return (
    <>
      <Button label="Open Dialog" onPress={() => setDialogVisible(true)} />
      
      <Dialog
        visible={dialogVisible}
        onClose={() => setDialogVisible(false)}
        title="My Dialog"
        footer={
          <>
            <Button
              label="Cancel"
              emphasis="Medium"
              onPress={() => setDialogVisible(false)}
            />
            <Button
              label="Confirm"
              emphasis="High"
              onPress={() => {
                // Handle confirmation
                setDialogVisible(false);
              }}
            />
          </>
        }
      >
        <View>
          <Text>Your dialog content goes here</Text>
        </View>
      </Dialog>
    </>
  );
}
```

### Different Sizes

```tsx
// Large dialog (default)
<Dialog size="Large" title="Large Dialog">
  <Text>Content</Text>
</Dialog>

// Medium dialog
<Dialog size="Medium" title="Medium Dialog">
  <Text>Content</Text>
</Dialog>

// Small dialog
<Dialog size="Small" title="Small Dialog">
  <Text>Content</Text>
</Dialog>
```

### Without Header or Footer

```tsx
// No header
<Dialog showHeader={false}>
  <Text>Content without header</Text>
</Dialog>

// No footer
<Dialog showFooter={false} title="No Footer">
  <Text>Content without footer</Text>
</Dialog>

// No close button
<Dialog showClose={false} title="No Close Button">
  <Text>Content without close button</Text>
</Dialog>
```

### Custom Footer Buttons

```tsx
<Dialog
  title="Custom Actions"
  footer={
    <>
      <Button label="Action 1" emphasis="Low" />
      <Button label="Action 2" emphasis="Medium" />
      <Button label="Primary Action" emphasis="High" />
    </>
  }
>
  <Text>Content</Text>
</Dialog>
```

## Component Architecture

The Dialog component is composed of:

1. **Modal** (React Native) - Provides the overlay and modal behavior
2. **DialogHeader** - Header with title and divider
3. **DialogFooter** - Footer with button group and divider
4. **IconButton** - Close button in the top-right corner
5. **ScrollView** - Content area with vertical scrolling

## Styling

All styling is pixel-perfect and derived from Figma variables:

- **No custom CSS** is written
- **All dimensions** come from Figma design tokens
- **Colors** are resolved from the design system
- **Shadows** use Figma's shadow specifications
- **Spacing** follows the design system's padding and gap values

## Storybook

View all Dialog variants and states in Storybook:

```bash
npm run storybook
```

Available stories:
- Default
- Large / Medium / Small sizes
- No Padding
- No Close button
- No Header
- No Footer
- Minimal Dialog

## Accessibility

The Dialog component:
- Uses React Native's `Modal` component for proper overlay behavior
- Supports `onRequestClose` for Android back button
- Provides keyboard dismissal on web
- Includes proper semantic structure

## Notes

- The Dialog uses `Modal` with `transparent={true}` for the overlay effect
- Content area is scrollable via `ScrollView`
- Close button uses the `IconButton` component with `XCloseIcon`
- Shadow styling works best on web; React Native platforms may have limited shadow support

