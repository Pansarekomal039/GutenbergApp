import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
  Alert,
  ActivityIndicator,
  Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as WebBrowser from 'expo-web-browser';
import ApiService from '../services/api';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import theme from '../styles/theme';

const BooksScreen = ({ route, navigation }) => {
  const { genre } = route.params;
  const insets = useSafeAreaInsets();
  
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [nextPage, setNextPage] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  /**
   * Fetch books from API with current filters
   */
  const fetchBooks = useCallback(async (isSearch = false) => {
    try {
      if (isSearch) {
        setLoading(true);
      }

      let response;
      if (searchQuery.trim()) {
        response = await ApiService.searchBooks(genre, searchQuery);
      } else {
        response = await ApiService.getBooksByGenre(genre);
      }

      setBooks(response.results || []);
      setNextPage(response.next);
      setHasMore(!!response.next);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch books. Please try again.');
      console.error('Fetch books error:', error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [genre, searchQuery]);

  /**
   * Load more books for infinite scroll
   */
  const loadMoreBooks = async () => {
    if (loadingMore || !nextPage || !hasMore) return;

    try {
      setLoadingMore(true);
      const response = await ApiService.getBooksFromUrl(nextPage);
      
      setBooks(prevBooks => [...prevBooks, ...(response.results || [])]);
      setNextPage(response.next);
      setHasMore(!!response.next);
    } catch (error) {
      Alert.alert('Error', 'Failed to load more books.');
      console.error('Load more error:', error);
    } finally {
      setLoadingMore(false);
    }
  };

  /**
   * Handle book selection and open in browser
   */
  const handleBookPress = async (book) => {
    try {
      const formats = book.formats || {};
      let bookUrl = null;
      
      // Check formats in priority order
      if (formats['text/html']) {
        bookUrl = formats['text/html'];
      } else if (formats['application/pdf']) {
        bookUrl = formats['application/pdf'];
      } else if (formats['text/plain']) {
        bookUrl = formats['text/plain'];
      }

      // Handle zip files
      if (bookUrl && bookUrl.toLowerCase().endsWith('.zip')) {
        const alternativeFormats = Object.entries(formats).find(
          ([format, url]) => 
            !url.toLowerCase().endsWith('.zip') && 
            (format.startsWith('text/html') || format.startsWith('application/pdf') || format.startsWith('text/plain'))
        );
        
        if (alternativeFormats) {
          bookUrl = alternativeFormats[1];
        } else {
          bookUrl = null;
        }
      }

      if (bookUrl) {
        // Open in web browser
        await WebBrowser.openBrowserAsync(bookUrl);
      } else {
        Alert.alert('Error', 'No viewable version available');
      }
    } catch (error) {
      console.error('Error opening book:', error);
      Alert.alert('Error', 'Failed to open book. Please try again.');
    }
  };

  /**
   * Render individual book item using BookCard component
   */
  const renderBookItem = ({ item }) => (
    <View style={styles.bookCardWrapper}>
      <BookCard
        book={item}
        onPress={() => handleBookPress(item)}
      />
    </View>
  );

  /**
   * Render loading indicator for infinite scroll
   */
  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color={theme.colors.primary} />
        <Text style={styles.footerText}>Loading more books...</Text>
      </View>
    );
  };

  // Search with debouncing
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchBooks(true);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, fetchBooks]);

  // Initial data fetch
  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  return (
    <View style={[
      styles.container,
      { 
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
        paddingRight: insets.right,
      }
    ]}>
      <StatusBar 
        barStyle="dark-content" 
        backgroundColor={theme.colors.background} 
        translucent={true}
      />
      
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.genreHeader}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image 
              source={require("../../assets/images/Back.png")}
              style={styles.backArrow}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text style={styles.genreTitle}>{genre}</Text>
        </View>
        
        {/* Search Bar Component */}
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search books..."
          style={styles.searchBar}
        />
      </View>

      {/* Content Section */}
      {loading ? (
        // Loading Spinner Component
        <LoadingSpinner text="Loading books..." />
      ) : (
        // Books List
        <FlatList
          data={books}
          renderItem={renderBookItem}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          contentContainerStyle={styles.booksList}
          columnWrapperStyle={styles.booksRow}
          onEndReached={loadMoreBooks}
          onEndReachedThreshold={0.5}
          ListFooterComponent={renderFooter}
          ListEmptyComponent={
            // Empty State Component
            <EmptyState
              title="No books found"
              message={searchQuery ? 
                `No books found for "${searchQuery}" in ${genre}` : 
                `No books available in ${genre}`
              }
            />
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingHorizontal: theme.spacing.medium,
    paddingTop: theme.spacing.medium,
    paddingBottom: theme.spacing.small,
  },
  genreHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.medium,
  },
  backArrow: {
    width: 24,
    height: 24,
    marginRight: 12,
  },
  genreTitle: {
    ...theme.typography.h2,
    color: theme.colors.primary,
  },
  searchBar: {
    marginBottom: theme.spacing.medium,
  },
  booksList: {
    paddingHorizontal: theme.spacing.medium,
    flexGrow: 1,
  },
  booksRow: {
    justifyContent: 'space-between',
    marginBottom: theme.spacing.medium,
  },
  bookCardWrapper: {
    width: '48%',
  },
  footerLoader: {
    paddingVertical: theme.spacing.medium,
    alignItems: 'center',
  },
  footerText: {
    ...theme.typography.body,
    color: theme.colors.gray,
    marginTop: theme.spacing.small,
  },
});

export default BooksScreen;