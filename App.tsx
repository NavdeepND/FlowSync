import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { AuthProvider } from './src/context/AuthContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Config from 'react-native-config';

if (!Config.WEB_CLIENT_ID) {
  throw new Error('WEB_CLIENT_ID is missing in .env');
}

if (!Config.DRIVE_SCOPE || !Config.CALENDAR_SCOPE) {
  throw new Error('Scopes are missing in .env');
}

GoogleSignin.configure({
  webClientId: Config.WEB_CLIENT_ID, // from Google Cloud Console
  scopes: [
    Config.DRIVE_SCOPE || '',
    Config.CALENDAR_SCOPE || '',
  ],
  offlineAccess: true,
});

const App = () => {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
    </SafeAreaProvider>
  );
};

export default App;