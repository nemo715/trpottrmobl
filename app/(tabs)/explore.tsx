import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Search, MapPin, User, Users } from 'lucide-react-native';
import { TopNavBar } from '@/components/ui/TopNavBar';
import { TravelColors } from '@/constants/Colors';
import { MOCK_POSTS, MOCK_USERS, MOCK_TRIBES, getCurrentUser } from '@/utils/mockData';
import { DESTINATIONS } from '@/constants/TravelData';
import { Post } from '@/types/post';
import { User as UserType } from '@/types/user';
import { Tribe } from '@/types/tribe';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 48) / 2;

export default function ExploreScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [showFilters, setShowFilters] = useState(false); // State to toggle filter visibility
  const currentUser = getCurrentUser();

  // Get users and tribes that the current user is following
  const followingUsers = useMemo(() => {
    return MOCK_USERS.filter(user => user.id !== currentUser.id && user.stats.followers > 5000);
  }, [currentUser.id]);

  const followingTribes = useMemo(() => {
    return MOCK_TRIBES.filter(tribe => tribe.isMember);
  }, []);

  // Get users that the current user is NOT following
  const usersToFollow = useMemo(() => {
    return MOCK_USERS.filter(user => user.id !== currentUser.id && user.stats.followers <= 5000);
  }, [currentUser.id]);

  // Filter data based on search query and active filter
  const filteredData = useMemo(() => {
    if (!searchQuery) return { destinations: [], users: [], tribes: [], posts: [] };

    const lowerSearchQuery = searchQuery.toLowerCase();

    // Filter destinations
    const filteredDestinations = DESTINATIONS.filter(destination =>
      destination.toLowerCase().includes(lowerSearchQuery)
    );

    // Filter users
    const filteredUsers = MOCK_USERS.filter(user =>
      user.displayName.toLowerCase().includes(lowerSearchQuery) ||
      user.username.toLowerCase().includes(lowerSearchQuery) ||
      user.bio.toLowerCase().includes(lowerSearchQuery)
    );

    // Filter tribes
    const filteredTribes = MOCK_TRIBES.filter(tribe =>
      tribe.name.toLowerCase().includes(lowerSearchQuery) ||
      tribe.description.toLowerCase().includes(lowerSearchQuery) ||
      tribe.category.toLowerCase().includes(lowerSearchQuery)
    );

    // Filter posts
    const filteredPosts = MOCK_POSTS.filter(post =>
      post.caption.toLowerCase().includes(lowerSearchQuery) ||
      post.location.city.toLowerCase().includes(lowerSearchQuery) ||
      post.tags.some(tag => tag.toLowerCase().includes(lowerSearchQuery))
    );

    return {
      destinations: filteredDestinations,
      users: filteredUsers,
      tribes: filteredTribes,
      posts: filteredPosts,
    };
  }, [searchQuery]);

  const filters = ['All', 'Destinations', 'Activities', 'People', 'Tribes'];

  // Render search results when there's a search query
  const renderSearchResults = () => {
    if (!searchQuery) return null;

    return (
      <View style={styles.searchResultsContainer}>
        {filteredData.destinations.length > 0 && (
          <View style={styles.searchSection}>
            <Text style={styles.searchSectionTitle}>Destinations</Text>
            <FlatList
              data={filteredData.destinations}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({ item, index }) => (
                <TouchableOpacity style={styles.destinationCard}>
                  <Image
                    source={{ uri: MOCK_POSTS[index % MOCK_POSTS.length].media[0].url }}
                    style={styles.destinationImage}
                  />
                  <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.8)']}
                    style={styles.destinationOverlay}
                  >
                    <MapPin size={16} color={TravelColors.neutral.white} />
                    <Text style={styles.destinationName}>{item}</Text>
                  </LinearGradient>
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item}
            />
          </View>
        )}

        {filteredData.users.length > 0 && (
          <View style={styles.searchSection}>
            <Text style={styles.searchSectionTitle}>People</Text>
            <FlatList
              data={filteredData.users}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.userCard}>
                  <Image source={{ uri: item.avatar }} style={styles.userAvatar} />
                  <Text style={styles.userName}>{item.displayName}</Text>
                  <Text style={styles.userStats}>
                    {item.stats.countriesVisited} countries
                  </Text>
                  <TouchableOpacity style={styles.followButton}>
                    <Text style={styles.followButtonText}>Follow</Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item.id}
            />
          </View>
        )}

        {filteredData.tribes.length > 0 && (
          <View style={styles.searchSection}>
            <Text style={styles.searchSectionTitle}>Tribes</Text>
            <FlatList
              data={filteredData.tribes}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.tribeCard}>
                  <Image source={{ uri: item.coverImage }} style={styles.tribeImage} />
                  <View style={styles.tribeInfo}>
                    <Text style={styles.tribeName}>{item.name}</Text>
                    <Text style={styles.tribeMembers}>{item.memberCount} members</Text>
                  </View>
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item.id}
            />
          </View>
        )}

        {filteredData.posts.length > 0 && (
          <View style={styles.searchSection}>
            <Text style={styles.searchSectionTitle}>Posts</Text>
            <View style={styles.masonryGrid}>
              {filteredData.posts.map((post, index) => (
                <TouchableOpacity
                  key={post.id}
                  style={[
                    styles.masonryItem,
                    { height: index % 3 === 0 ? 200 : index % 2 === 0 ? 250 : 180 },
                  ]}
                >
                  <Image source={{ uri: post.media[0].url }} style={styles.masonryImage} />
                  <View style={styles.masonryInfo}>
                    <Text style={styles.masonryLocation}>{post.location.city}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <TopNavBar title="Explore" />

      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Search size={20} color={TravelColors.neutral.gray400} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search destinations, people, tribes..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={TravelColors.neutral.gray400}
          />
        </View>
      </View>

      {/* Travel Shop Promotion Card - Always visible at the top */}
      <TouchableOpacity 
        style={styles.shopPromotionCard}
        onPress={() => router.push('/(tabs)/shop')}
      >
        <LinearGradient
          colors={[TravelColors.primary.blue, TravelColors.primary.cyan]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.shopPromotionGradient}
        >
          <View style={styles.shopPromotionContent}>
            <View style={styles.shopIconContainer}>
              <MapPin size={24} color={TravelColors.neutral.white} />
            </View>
            <View style={styles.shopTextContainer}>
              <Text style={styles.shopTitle}>Travel Shop</Text>
              <Text style={styles.shopSubtitle}>Essential gear for your adventures</Text>
            </View>
            <View style={styles.shopArrowContainer}>
              <Text style={styles.shopArrow}>→</Text>
            </View>
          </View>
        </LinearGradient>
      </TouchableOpacity>

      {/* Compact filter toggle button */}
      <TouchableOpacity 
        style={styles.filterToggle}
        onPress={() => setShowFilters(!showFilters)}
      >
        <Text style={styles.filterToggleText}>
          {showFilters ? 'Hide Filters' : 'Show Filters'}
        </Text>
      </TouchableOpacity>

      {/* Collapsible filter section */}
      {showFilters && (
        <View style={styles.filterContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterContentContainer}
          >
            {filters.map((filter) => (
              <TouchableOpacity
                key={filter}
                onPress={() => setActiveFilter(filter)}
                style={[
                  styles.filterChip,
                  activeFilter === filter && styles.filterChipActive,
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    activeFilter === filter && styles.filterTextActive,
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Show search results if there's a search query */}
        {searchQuery ? (
          renderSearchResults()
        ) : (
          <>
            {/* Following Section */}
            {(followingUsers.length > 0 || followingTribes.length > 0) && (
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Following</Text>
                  <TouchableOpacity onPress={() => console.log('See all following')}>
                    <Text style={styles.seeAllText}>See all</Text>
                  </TouchableOpacity>
                </View>
                
                {followingUsers.length > 0 && (
                  <View style={styles.subSection}>
                    <View style={styles.subSectionHeader}>
                      <User size={16} color={TravelColors.neutral.gray600} />
                      <Text style={styles.subSectionTitle}>People</Text>
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                      {followingUsers.map((user) => (
                        <TouchableOpacity key={user.id} style={styles.userCard}>
                          <Image source={{ uri: user.avatar }} style={styles.userAvatar} />
                          <Text style={styles.userName}>{user.displayName}</Text>
                          <Text style={styles.userStats}>
                            {user.stats.countriesVisited} countries
                          </Text>
                          <TouchableOpacity style={styles.followButton}>
                            <Text style={styles.followButtonText}>Following</Text>
                          </TouchableOpacity>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                )}

                {followingTribes.length > 0 && (
                  <View style={styles.subSection}>
                    <View style={styles.subSectionHeader}>
                      <Users size={16} color={TravelColors.neutral.gray600} />
                      <Text style={styles.subSectionTitle}>Tribes</Text>
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                      {followingTribes.map((tribe) => (
                        <TouchableOpacity key={tribe.id} style={styles.tribeCard}>
                          <Image source={{ uri: tribe.coverImage }} style={styles.tribeImage} />
                          <View style={styles.tribeInfo}>
                            <Text style={styles.tribeName}>{tribe.name}</Text>
                            <Text style={styles.tribeMembers}>{tribe.memberCount} members</Text>
                          </View>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                )}
              </View>
            )}

            {/* People to Follow Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>People to Follow</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {usersToFollow.map((user) => (
                  <TouchableOpacity key={user.id} style={styles.userCard}>
                    <Image source={{ uri: user.avatar }} style={styles.userAvatar} />
                    <Text style={styles.userName}>{user.displayName}</Text>
                    <Text style={styles.userStats}>
                      {user.stats.countriesVisited} countries
                    </Text>
                    <TouchableOpacity style={styles.followButton}>
                      <Text style={styles.followButtonText}>Follow</Text>
                    </TouchableOpacity>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Travel Buddies Near You Section */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Travel Buddies Near You</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {MOCK_USERS.map((user) => (
                  <TouchableOpacity key={user.id} style={styles.userCard}>
                    <Image source={{ uri: user.avatar }} style={styles.userAvatar} />
                    <Text style={styles.userName}>{user.displayName}</Text>
                    <Text style={styles.userStats}>
                      {user.stats.countriesVisited} countries
                    </Text>
                    <TouchableOpacity style={styles.followButton}>
                      <Text style={styles.followButtonText}>Follow</Text>
                    </TouchableOpacity>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Trending Terrains Section - TODO: Implement later */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Trending Terrains</Text>
              <View style={styles.terrainPlaceholder}>
                <Text style={styles.terrainPlaceholderText}>Coming soon: Explore trending travel terrains and landscapes</Text>
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: TravelColors.neutral.gray100,
  },
  searchContainer: {
    padding: 16,
    backgroundColor: TravelColors.neutral.white,
    paddingTop: 12,
    paddingBottom: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: TravelColors.neutral.gray100,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    color: TravelColors.neutral.black,
  },
  // Travel Shop Promotion Card styles
  shopPromotionCard: {
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    overflow: 'hidden',
  },
  shopPromotionGradient: {
    padding: 16,
  },
  shopPromotionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  shopIconContainer: {
    marginRight: 12,
  },
  shopTextContainer: {
    flex: 1,
  },
  shopTitle: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 16,
    fontWeight: 'bold',
    color: TravelColors.neutral.white,
    marginBottom: 2,
  },
  shopSubtitle: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
  },
  shopArrowContainer: {
    marginLeft: 12,
  },
  shopArrow: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 20,
    color: TravelColors.neutral.white,
  },
  // Compact filter toggle button
  filterToggle: {
    backgroundColor: TravelColors.neutral.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: TravelColors.neutral.gray200,
  },
  filterToggleText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    color: TravelColors.primary.blue,
    fontWeight: 'bold',
  },
  // Collapsible filter section
  filterContainer: {
    backgroundColor: TravelColors.neutral.white,
    borderBottomWidth: 1,
    borderBottomColor: TravelColors.neutral.gray200,
  },
  filterContentContainer: {
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: TravelColors.neutral.gray100,
    marginRight: 6,
  },
  filterChipActive: {
    backgroundColor: TravelColors.primary.blue,
  },
  filterText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 11,
    color: TravelColors.neutral.gray600,
  },
  filterTextActive: {
    color: TravelColors.neutral.white,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  searchResultsContainer: {
    padding: 16,
  },
  searchSection: {
    marginBottom: 20,
  },
  searchSectionTitle: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 16,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    marginBottom: 10,
  },
  section: {
    paddingVertical: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  subSection: {
    marginBottom: 12,
  },
  subSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  subSectionTitle: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    marginLeft: 6,
  },
  seeAllText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.primary.blue,
  },
  sectionTitle: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 16,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    marginBottom: 10,
    paddingHorizontal: 16,
  },
  destinationCard: {
    width: 140,
    height: 180,
    marginLeft: 12,
    borderRadius: 10,
    overflow: 'hidden',
  },
  destinationImage: {
    width: '100%',
    height: '100%',
  },
  destinationOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  destinationName: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 11,
    color: TravelColors.neutral.white,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  masonryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
  },
  masonryItem: {
    width: COLUMN_WIDTH,
    margin: 3,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: TravelColors.neutral.gray200,
  },
  masonryImage: {
    width: '100%',
    height: '100%',
  },
  masonryInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 6,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  masonryLocation: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 9,
    color: TravelColors.neutral.white,
    fontWeight: 'bold',
  },
  userCard: {
    width: 100,
    alignItems: 'center',
    marginLeft: 12,
    backgroundColor: TravelColors.neutral.white,
    padding: 10,
    borderRadius: 10,
  },
  userAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginBottom: 6,
  },
  userName: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 11,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    textAlign: 'center',
    marginBottom: 3,
  },
  userStats: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 9,
    color: TravelColors.neutral.gray600,
    marginBottom: 6,
  },
  followButton: {
    backgroundColor: TravelColors.primary.blue,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 5,
  },
  followButtonText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 9,
    color: TravelColors.neutral.white,
    fontWeight: 'bold',
  },
  tribeCard: {
    width: 140,
    marginLeft: 12,
    backgroundColor: TravelColors.neutral.white,
    borderRadius: 10,
    overflow: 'hidden',
  },
  tribeImage: {
    width: '100%',
    height: 80,
  },
  tribeInfo: {
    padding: 10,
  },
  tribeName: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    marginBottom: 3,
  },
  tribeMembers: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 10,
    color: TravelColors.neutral.gray600,
  },
  terrainPlaceholder: {
    backgroundColor: TravelColors.neutral.white,
    padding: 20,
    marginHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  terrainPlaceholderText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    color: TravelColors.neutral.gray600,
    textAlign: 'center',
  },
});