/**
 * @format
 */

import {AppRegistry, Platform} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import Config from './config.json'
import { ScriptManager, Script, Federated } from '@callstack/repack/client';

const resolveURL = Federated.createURLResolver(Config);

ScriptManager.shared.addResolver(async (scriptId, caller) => {
  if (__DEV__ && caller === 'main') {
    return {
      url: Script.getDevServerURL(scriptId),
      cache: false,
    };
  }

  const resolved = resolveURL(scriptId, caller);
  if (!resolved) {
    return undefined;
  }

  return {
    url: resolved,
    query: {
      platform: Platform.OS,
    },
  };
});

import 'react-native-biometrics';
import 'react-native-mmkv';
import 'react-native-safe-area-context';
import 'react-native-screens';
import 'react-native-svg';
import '@react-navigation/native';
import '@react-navigation/native-stack';
import '@reduxjs/toolkit';
import 'react-redux';
import 'redux';
import 'redux-thunk';
import 'node-forge';

AppRegistry.registerComponent(appName, () => App);
