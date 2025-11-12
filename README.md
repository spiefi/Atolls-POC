# Atolls POC - React Native + Storybook

A proof-of-concept project demonstrating React Native components with TypeScript, viewable in both a native mobile app and Storybook web interface.

## Features

- ✅ React Native with TypeScript
- ✅ Expo for simplified development
- ✅ React Native Web support
- ✅ Storybook for component preview and documentation
- ✅ Components written once, viewable everywhere
- ✅ Proper folder structure with co-located stories

## Project Structure

```
/Users/spiefi/Cursor project/Test 123/Atolls POC/
├── .storybook/              # Storybook configuration
│   ├── main.ts              # Main Storybook config
│   └── preview.tsx          # Storybook preview config
├── src/
│   └── components/          # React Native components
│       ├── Button/
│       │   ├── Button.tsx
│       │   ├── Button.stories.tsx
│       │   └── index.ts
│       ├── Card/
│       │   ├── Card.tsx
│       │   ├── Card.stories.tsx
│       │   └── index.ts
│       └── index.ts
├── App.tsx                  # Main React Native app
├── app.json                 # Expo configuration
├── babel.config.js          # Babel configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```

## Prerequisites

- Node.js 18+ and npm
- For iOS development: macOS with Xcode
- For Android development: Android Studio

## Installation

1. **Install dependencies:**

```bash
npm install
```

2. **Install Expo CLI globally (optional):**

```bash
npm install -g expo-cli
```

## Usage

### Running the React Native App

Start the Expo development server:

```bash
npm start
```

Then choose your platform:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Press `w` for web browser
- Scan QR code with Expo Go app on your phone

Or use specific commands:

```bash
npm run ios      # Run on iOS
npm run android  # Run on Android
npm run web      # Run in web browser
```

### Running Storybook

Start Storybook web interface:

```bash
npm run storybook
```

This will open Storybook in your browser at `http://localhost:6006` where you can:
- Browse all components
- Interact with component props using controls
- View component documentation
- Test different component states

### Building Storybook

To build a static version of Storybook:

```bash
npm run build-storybook
```

The static files will be generated in `storybook-static/` directory.

## How It Works

### React Native Web Integration

The project uses React Native Web to render React Native components in a browser environment. This is configured in:

1. **Babel configuration** (`babel.config.js`):
   - Uses `babel-preset-expo` for React Native
   - Includes `react-native-web` plugin for web compatibility

2. **Storybook webpack configuration** (`.storybook/main.ts`):
   - Aliases `react-native` to `react-native-web`
   - Configures proper file resolution for `.web.tsx` extensions
   - Sets up babel-loader with React Native Web support

3. **Component Development**:
   - Components are written using React Native primitives (`View`, `Text`, `TouchableOpacity`, etc.)
   - Styles use `StyleSheet` from React Native
   - Components work identically on mobile and web

## Creating New Components

1. Create a new folder in `src/components/`:

```bash
mkdir src/components/YourComponent
```

2. Create the component file:

```typescript
// src/components/YourComponent/YourComponent.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export interface YourComponentProps {
  // Your props here
}

export const YourComponent: React.FC<YourComponentProps> = (props) => {
  return (
    <View style={styles.container}>
      <Text>Your Component</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // Your styles here
  }
});
```

3. Create the story file:

```typescript
// src/components/YourComponent/YourComponent.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { YourComponent } from './YourComponent';

const meta: Meta<typeof YourComponent> = {
  title: 'Components/YourComponent',
  component: YourComponent,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof YourComponent>;

export const Default: Story = {
  args: {
    // Your default props
  }
};
```

4. Create the index file:

```typescript
// src/components/YourComponent/index.ts
export { YourComponent } from './YourComponent';
export type { YourComponentProps } from './YourComponent';
```

5. Export from main components index:

```typescript
// src/components/index.ts
export { YourComponent } from './YourComponent';
export type { YourComponentProps } from './YourComponent';
```

## Technologies Used

- **React Native** - Mobile app framework
- **Expo** - React Native development platform
- **TypeScript** - Type safety
- **React Native Web** - Web rendering for React Native
- **Storybook** - Component development and documentation
- **Webpack** - Module bundler for Storybook

## Notes

- Components use React Native primitives, ensuring true cross-platform compatibility
- Storybook runs in web mode but renders React Native components via React Native Web
- The same component code works in:
  - iOS app
  - Android app
  - Expo web
  - Storybook web interface

## Troubleshooting

### Storybook doesn't load components

Make sure all dependencies are installed:
```bash
npm install
```

### React Native app won't start

Clear the cache:
```bash
npx expo start -c
```

### TypeScript errors

Ensure TypeScript version matches:
```bash
npm install typescript@^5.3.0
```

## License

This is a proof-of-concept project.

