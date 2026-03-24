import { AppRegistry } from 'react-native';
import { name as appName } from './app.json';

let AppComponent;
if (__DEV__) {
  AppComponent = require('./.storybook').default;
} else {
  AppComponent = require('./App').default;
}

AppRegistry.registerComponent(appName, () => AppComponent);