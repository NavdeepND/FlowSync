import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import styles from './styles';
import { useAuth } from '../../context/AuthContext';
import { StringConstants } from '../../constants/StringConstants';

const SplashScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { setAccessToken } = useAuth();

  useEffect(() => {
    init();
  }, []);

  const init = async () => {
    try {
      // Small delay for better UX
      setTimeout(async () => {
        const user = await GoogleSignin.getCurrentUser();
        if (user) {
          const tokens = await GoogleSignin.getTokens();
          setAccessToken(tokens.accessToken);
          setTimeout(() => {
            navigation.replace('Dashboard');
          }, 0);
          
        } else {
          navigation.replace('Login');
        }
      }, 1500);
    } catch (error) {
      navigation.replace('Login');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.title}>{StringConstants.FLOWSYNC}</Text>
      <ActivityIndicator size="large" style={styles.loader} />
      <Text style={styles.subtitle}>{StringConstants.LOADING_WORKSPACE}</Text>
    </View>
  );
};

export default SplashScreen;