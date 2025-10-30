import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import theme from '../styles/theme';

// Empty state component for when no data is available

const EmptyState = ({ title, message, style }) => {
  return (
    <View style={[styles.container, style]}>
      {title && (
        <Text style={styles.title}>
          {title}
        </Text>
      )}
      
      {message && (
        <Text style={styles.message}>
          {message}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xlarge,
  },
  title: {
    ...theme.typography.h2,
    color: theme.colors.dark,
    marginBottom: theme.spacing.medium,
    textAlign: 'center',
  },
  message: {
    ...theme.typography.body,
    color: theme.colors.gray,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default EmptyState;