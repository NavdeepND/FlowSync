import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { useAuth } from '../../context/AuthContext';
import styles from './styles';
import { StringConstants } from '../../constants/StringConstants';

const LoginScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [loading, setLoading] = useState(false);
  const { setAccessToken } = useAuth();

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);

      await GoogleSignin.hasPlayServices();

      const userInfo = await GoogleSignin.signIn();
      const tokens = await GoogleSignin.getTokens();
      setAccessToken(tokens.accessToken);
      // Navigate after success
      setTimeout(() => {
        navigation.replace('Dashboard');
      }, 0);

    } catch (error: any) {
      if (error.code === 'SIGN_IN_CANCELLED') {
        Alert.alert(StringConstants.CANCELLED, StringConstants.USER_CANCELLED_LOGIN);
      } else if (error.code === 'IN_PROGRESS') {
        Alert.alert(StringConstants.PLEASE_WAIT, StringConstants.SIGNIN_PROGRESS);
      } else if (error.code === 'PLAY_SERVICES_NOT_AVAILABLE') {
        Alert.alert(StringConstants.ERROR, StringConstants.GOOGLE_PLAY_NOT_AVAILABLE);
      } else {
        Alert.alert(StringConstants.ERROR, StringConstants.SOMETHING_WENT_WRONG);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Text style={styles.title}>{StringConstants.WELCOME_FLOWSYNC}</Text>

      <Text style={styles.subtitle}>
        {StringConstants.SIGN_IN_TO_ACCESS}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={handleGoogleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>{StringConstants.SIGN_IN_GOOGLE}</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default LoginScreen;