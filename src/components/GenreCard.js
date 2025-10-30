import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Image,
} from 'react-native';
import theme from '../styles/theme';

/**
 * GenreCard Component
 * Displays a genre category as a clickable card with icon and text
 * 
 * @param {Object} props
 * @param {string} props.genre - The genre name
 * @param {function} props.onPress - Function to call when card is pressed
 * @param {Object} props.style - Additional styles to apply
 */
const GenreCard = ({ genre, onPress, style }) => {
  /**
   * Get the appropriate icon for the genre
   * Falls back to default icon if specific one not available
   */
  const getGenreIcon = () => {
    try {
      // Try to load genre-specific icon
      return require(`../assets/genre-icons/${genre.toLowerCase()}-icon.png`);
    } catch (error) {
      // Fallback to default icon
      return require('../assets/genre-icons/default-genre-icon.png');
    }
  };

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Genre Icon */}
      <Image
        source={getGenreIcon()}
        style={styles.icon}
        resizeMode="contain"
      />
      
      {/* Genre Name */}
      <Text style={styles.text} numberOfLines={2}>
        {genre}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 120,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.small,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.small,
    // Shadow effects
    shadowColor: '#D3D1EE',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 3,
  },
  icon: {
    width: 40,
    height: 40,
    marginBottom: theme.spacing.small,
  },
  text: {
    ...theme.typography.genreCard,
    color: theme.colors.primary,
    textAlign: 'center',
    fontWeight: '600',
  },
});

export default GenreCard;