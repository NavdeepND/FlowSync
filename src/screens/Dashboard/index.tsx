import React from 'react';
import { View, Text, TouchableOpacity, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { useAuth } from '../../context/AuthContext';
import styles from './styles';
import AppSafeArea from '../../components/AppSafeArea';
import { StringConstants } from '../../constants/StringConstants';

const Dashboard: React.FC = () => {
  const navigation = useNavigation<any>();
  const { setAccessToken } = useAuth();

  const handleLogout = async () => {
    await GoogleSignin.signOut();
    setAccessToken(null);
    navigation.replace('Login');
  };

  return (
    <AppSafeArea>
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Text style={styles.title}>{StringConstants.DASHBOARD}</Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('Calendar')}
      >
        <Text style={styles.cardText}>{StringConstants.OPEN_CALENDAR}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('Drive')}
      >
        <Text style={styles.cardText}>{StringConstants.OPEN_DRIVE}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logout} onPress={handleLogout}>
        <Text style={styles.logoutText}>{StringConstants.LOGOUT}</Text>
      </TouchableOpacity>
    </View>
    </AppSafeArea>
  );
};

export default Dashboard;