import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './styles';

interface Props {
  children: React.ReactNode;
}

const AppSafeArea: React.FC<Props> = ({ children }) => {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.container}>{children}</View>
    </SafeAreaView>
  );
};

export default AppSafeArea;