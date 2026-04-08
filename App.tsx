/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View, Text } from 'react-native';

// Import Storybook directly
import StorybookUIRoot from './.storybook';

const USE_STORYBOOK = true; // Set to false to use main app

console.log('USE_STORYBOOK =', USE_STORYBOOK);

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';
  console.log('Rendering Main App');
  return (
    <View style={styles.container}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NewAppScreen templateFileName="App.tsx" />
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
  console.log('Rendering Storybook');
  Root = StorybookUIRoot;
} else {
  console.log('Rendering Main App');
  Root = App;
}

export default Root;