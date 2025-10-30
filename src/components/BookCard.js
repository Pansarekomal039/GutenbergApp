import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Image,
  View,
} from 'react-native';
import theme from '../styles/theme';

// Book card component for displaying book info

const BookCard = ({ book, onPress, style }) => {
  const getBookCover = () => {
    if (book.formats && book.formats['image/jpeg']) {
      return { uri: book.formats['image/jpeg'] };
    }
    return null;
  };

  const getAuthorName = () => {
    if (book.authors && book.authors.length > 0) {
      return book.authors.map(author => author.name).join(', ');
    }
    return 'Unknown Author';
  };

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.coverContainer}>
        {getBookCover() ? (
          <Image
            source={getBookCover()}
            style={styles.coverImage}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.placeholderCover}>
            <Text style={styles.placeholderText}>No Cover</Text>
          </View>
        )}
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={2}>
          {book.title}
        </Text>
        <Text style={styles.author} numberOfLines={1}>
          {getAuthorName()}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.small,
    shadowColor: '#D3D1EE',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 3,
  },
  coverContainer: {
    width: '100%',
    height: 160,
    borderRadius: theme.borderRadius.small,
    overflow: 'hidden',
    marginBottom: theme.spacing.small,
    backgroundColor: theme.colors.secondary,
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  placeholderCover: {
    width: '100%',
    height: '100%',
    backgroundColor: theme.colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    ...theme.typography.bookName,
    color: theme.colors.gray,
  },
  infoContainer: {
    flex: 1,
  },
  title: {
    ...theme.typography.bookName,
    color: theme.colors.dark,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  author: {
    ...theme.typography.bookAuthor,
    color: theme.colors.gray,
  },
});

export default BookCard;