import React from 'react';
import { createRoot } from 'react-dom/client';
import { AppRegistry } from 'react-native';
import App from './App';

// Register the app
AppRegistry.registerComponent('DialogPreview', () => App);

// Get the root element
const rootElement = document.getElementById('root');

if (rootElement) {
  // Use React Native Web's runApplication
  AppRegistry.runApplication('DialogPreview', {
    rootTag: rootElement,
  });
}

