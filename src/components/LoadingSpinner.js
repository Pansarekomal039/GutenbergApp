import React from 'react';
import {
  View,
  ActivityIndicator,
  Text,
  StyleSheet,
} from 'react-native';
import theme from '../styles/theme';

// Loading spinner with optional text

const LoadingSpinner = ({ text, size = 'large', style }) => {
  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator size={size} color={theme.colors.primary} />
      {text && (
        <Text style={styles.text}>
          {text}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.large,
  },
  text: {
    ...theme.typography.body,
    color: theme.colors.gray,
    marginTop: theme.spacing.medium,
    textAlign: 'center',
  },
});

export default LoadingSpinner;