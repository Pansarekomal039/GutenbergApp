import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../styles/theme';

// Search bar component with clear button

const SearchBar = ({ value, onChangeText, placeholder = "Search...", style }) => {
  const handleClear = () => {
    onChangeText('');
  };

  return (
    <View style={[styles.container, style]}>
      <Ionicons name="search" size={20} color={theme.colors.gray} style={styles.searchIcon} />
      
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.gray}
        clearButtonMode="never"
      />
      
      {value.length > 0 && (
        <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
          <Ionicons name="close-circle" size={16} color={theme.colors.gray} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.small,
    paddingHorizontal: theme.spacing.small,
    height: 40,
    shadowColor: '#D3D1EE',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 3,
  },
  searchIcon: {
    marginRight: theme.spacing.small,
  },
  input: {
    flex: 1,
    ...theme.typography.search,
    color: theme.colors.dark,
    height: '100%',
  },
  clearButton: {
    padding: 4,
  },
});

export default SearchBar;