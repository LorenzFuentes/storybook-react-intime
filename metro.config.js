const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const path = require('path');
const withStorybook = require('@storybook/react-native/metro/withStorybook');

/**
* Metro configuration
* https://reactnative.dev/docs/metro
*
* @type {import('@react-native/metro-config').MetroConfig}
*/
const config = {
  resolver: {
    resolverMainFields: ['react-native', 'browser', 'main'],
    sourceExts: ['js', 'jsx', 'ts', 'tsx', 'json', 'cjs', 'mjs'],
  },
  watchFolders: [
    __dirname,
  ],
  transformer: {
    unstable_allowRequireContext: true,
  },
};

let finalConfig = mergeConfig(getDefaultConfig(__dirname), config);

// Apply Storybook wrapper
finalConfig = withStorybook(finalConfig, {
  enabled: false,
  configPath: path.resolve(__dirname, './.storybook'),
});

module.exports = finalConfig;