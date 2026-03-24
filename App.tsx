/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View, Text } from 'react-native';

// Try to import Storybook, but handle errors
let StorybookUIRoot: any = null;
let storybookError = false;

try {
  StorybookUIRoot = require('./.storybook').default;
} catch (error) {
  console.warn('Failed to load Storybook:', error);
  storybookError = true;
}

const USE_STORYBOOK = false; // Set to false to use main app
console.log('USE_STORYBOOK',USE_STORYBOOK)
 
function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  return (
    <View style={styles.container}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NewAppScreen templateFileName="App.tsx" />
    </View>
  );
}

function ErrorFallback(): React.JSX.Element {
  return (
    <View style={[styles.container, styles.center]}>
      <Text style={styles.errorText}>Failed to load Storybook</Text>
      <Text style={styles.errorSubText}>Check metro.config.js has withStorybook wrapper</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 18,
    color: 'red',
    marginBottom: 10,
  },
  errorSubText: {
    fontSize: 14,
    color: 'gray',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
});

// Determine which component to render
let Root: React.ComponentType;

if (USE_STORYBOOK) {
  console.log('USE_STORYBOOK',USE_STORYBOOK)
  if (storybookError || !StorybookUIRoot) {
    Root = ErrorFallback;
  } else {
    Root = StorybookUIRoot;
  }
} else {
  Root = App;
}

export default Root;