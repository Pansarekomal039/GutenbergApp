import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
  ImageBackground,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import theme from '../styles/theme';

const GENRES = [
  'FICTION', 'DRAMA', 'HUMOR', 'POLITICS', 
  'PHILOSOPHY', 'HISTORY', 'ADVENTURE',
];

const HomeScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  const handleGenrePress = (genre) => {
    navigation.navigate('Books', { genre });
  };

  /**
   * Get icon for all genres
   */
  const getGenreIcon = (genre) => {
    const iconMap = {
      'FICTION': require("../../assets/images/Fiction.png"),
      'DRAMA': require("../../assets/images/Drama.png"),
      'HUMOR': require("../../assets/images/Humour.png"),
      'POLITICS': require("../../assets/images/Politics.png"),
      'PHILOSOPHY': require("../../assets/images/Philosophy.png"),
      'HISTORY': require("../../assets/images/History.png"),
      'ADVENTURE': require("../../assets/images/Adventure.png"),
    };
    
    return iconMap[genre] || null;
  };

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
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section with Background Pattern */}
        <View style={styles.headerContainer}>
          <ImageBackground
            source={require("../../assets/images/Pattern.png")}
            style={styles.headerBackground}
            resizeMode="repeat"
          >
            <View style={styles.headerOverlay}>
              <Text style={styles.title}>Gutenberg Project</Text>
              <Text style={styles.subtitle}>
                A social cataloging website that allows you to freely search its database of books, 
                annotations, and reviews.
              </Text>
            </View>
          </ImageBackground>
        </View>

        {/* Genre Cards */}
        <View style={styles.genresContainer}>
          {GENRES.map((genre) => {
            const genreIcon = getGenreIcon(genre);
            
            return (
              <TouchableOpacity
                key={genre}
                style={styles.genreCard}
                onPress={() => handleGenrePress(genre)}
                activeOpacity={0.7}
              >
                {/* Left side: Genre icon and text */}
                <View style={styles.genreLeft}>
                  {genreIcon && (
                    <Image 
                      source={genreIcon}
                      style={styles.genreIcon}
                      resizeMode="contain"
                    />
                  )}
                  <Text style={styles.genreText}>{genre}</Text>
                </View>
                
                {/* Right side: Next arrow PNG */}
                <Image 
                  source={require("../../assets/images/Next.png")}
                  style={styles.arrowIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  headerContainer: {
    marginBottom: theme.spacing.large,
  },
  headerBackground: {
    width: '100%',
    minHeight: 200,
  },
  headerOverlay: {
    paddingHorizontal: theme.spacing.medium,
    paddingTop: theme.spacing.xlarge,
    paddingBottom: theme.spacing.xlarge,
    backgroundColor: 'rgba(248, 247, 255, 0.8)', 
  },
  title: {
    fontSize: 48,
    fontWeight: '700',
    color: theme.colors.primary,
    marginBottom: theme.spacing.medium,
    textAlign: 'left',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: theme.colors.dark,
    lineHeight: 24,
    textAlign: 'left',
  },
  genresContainer: {
    paddingHorizontal: theme.spacing.medium,
  },
  genreCard: {
    width: '100%',
    height: 50,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.small,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: theme.spacing.medium,
    paddingHorizontal: 20,
    shadowColor: '#D3D1EE',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 3,
  },
  genreLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  genreIcon: {
    width: 24,
    height: 24,
    marginRight: 15,
  },
  genreText: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.dark,
    textTransform: 'uppercase',
  },
  arrowIcon: {
    width: 16,
    height: 16,
  },
});

export default HomeScreen;