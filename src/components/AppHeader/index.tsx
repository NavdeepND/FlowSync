import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import styles from './styles';

interface Props {
  title: string;
  showBack?: boolean;
}

const AppHeader: React.FC<Props> = ({ title, showBack = true }) => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      
      {/* LEFT (Back Button) */}
      {showBack ? (
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.placeholder} />
      )}

      {/* TITLE */}
      <Text style={styles.title}>{title}</Text>

      {/* RIGHT (empty for balance) */}
      <View style={styles.placeholder} />
    </View>
  );
};

export default AppHeader;