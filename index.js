// import { AppRegistry } from 'react-native';
// import { name as appName } from './app.json';
// import App from './App';
// let AppComponent;
// if (__DEV__) {
//   AppComponent = require('./.storybook');
// } else {
//   AppComponent = require('./App').default;
// }

// AppRegistry.registerComponent(appName, () => AppComponent);
import { AppRegistry } from 'react-native';
import { name as appName } from './app.json';
import App from './App';

AppRegistry.registerComponent(appName, () => App); 