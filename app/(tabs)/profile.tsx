import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Settings, MapPin, BarChart3, Map as MapIcon, Grid, Bookmark, Calendar } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TravelColors } from '@/constants/Colors';
import { getCurrentUser, MOCK_POSTS } from '@/utils/mockData';

const { width } = Dimensions.get('window');
const POST_SIZE = (width - 48) / 3;

export default function ProfileScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'posts' | 'saved' | 'itineraries'>('posts');
  const user = getCurrentUser();
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <LinearGradient
          colors={[TravelColors.primary.blue, TravelColors.primary.cyan]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.headerGradient}
        >
          <Text style={styles.headerTitle}>Profile</Text>
          <TouchableOpacity
            style={styles.settingsButton}
            onPress={() => router.push('/settings')}
          >
            <Settings size={24} color={TravelColors.neutral.white} />
          </TouchableOpacity>
        </LinearGradient>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <Text style={styles.displayName}>{user.displayName}</Text>
          <Text style={styles.username}>@{user.username}</Text>
          <Text style={styles.bio}>{user.bio}</Text>

          <View style={styles.statsContainer}>
            <TouchableOpacity style={styles.statBox}>
              <Text style={styles.statNumber}>{user.stats.postsCount}</Text>
              <Text style={styles.statLabel}>Posts</Text>
            </TouchableOpacity>
            <View style={styles.statDivider} />
            <TouchableOpacity style={styles.statBox}>
              <Text style={styles.statNumber}>{user.stats.followers.toLocaleString()}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </TouchableOpacity>
            <View style={styles.statDivider} />
            <TouchableOpacity style={styles.statBox}>
              <Text style={styles.statNumber}>{user.stats.following}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.editButton}
            onPress={() => router.push('/edit-profile')}
          >
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => router.push('/stats')}
          >
            <LinearGradient
              colors={[TravelColors.primary.blue, TravelColors.primary.cyan]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.actionGradient}
            >
              <BarChart3 size={24} color={TravelColors.neutral.white} />
              <Text style={styles.actionTitle}>Statistics</Text>
              <Text style={styles.actionSubtitle}>View your travel stats</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => router.push('/map')}
          >
            <LinearGradient
              colors={[TravelColors.accent.green, TravelColors.accent.gold]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.actionGradient}
            >
              <MapIcon size={24} color={TravelColors.neutral.white} />
              <Text style={styles.actionTitle}>Map</Text>
              <Text style={styles.actionSubtitle}>Explore your travels</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        <View style={styles.travelHighlights}>
          <Text style={styles.sectionTitle}>Travel Highlights</Text>
          <View style={styles.highlightsGrid}>
            <View style={styles.highlightCard}>
              <View style={styles.highlightIcon}>
                <MapPin size={20} color={TravelColors.primary.blue} />
              </View>
              <Text style={styles.highlightNumber}>{user.stats.countriesVisited}</Text>
              <Text style={styles.highlightLabel}>Countries</Text>
            </View>
            <View style={styles.highlightCard}>
              <View style={styles.highlightIcon}>
                <Calendar size={20} color={TravelColors.accent.green} />
              </View>
              <Text style={styles.highlightNumber}>{user.stats.totalTrips}</Text>
              <Text style={styles.highlightLabel}>Trips</Text>
            </View>
            <View style={styles.highlightCard}>
              <View style={styles.highlightIcon}>
                <MapPin size={20} color={TravelColors.accent.purple} />
              </View>
              <Text style={styles.highlightNumber}>{user.stats.citiesVisited}</Text>
              <Text style={styles.highlightLabel}>Cities</Text>
            </View>
          </View>
        </View>

        {user.badges.length > 0 && (
          <View style={styles.badgesSection}>
            <Text style={styles.sectionTitle}>Recent Badges</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {user.badges.map((badge) => (
                <View key={badge.id} style={styles.badgeCard}>
                  <Text style={styles.badgeIcon}>{badge.icon}</Text>
                  <Text style={styles.badgeName}>{badge.name}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        <View style={styles.contentSection}>
          <View style={styles.contentTabs}>
            <TouchableOpacity
              style={[styles.contentTab, activeTab === 'posts' && styles.activeContentTab]}
              onPress={() => setActiveTab('posts')}
            >
              <Grid size={20} color={activeTab === 'posts' ? TravelColors.primary.blue : TravelColors.neutral.gray400} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.contentTab, activeTab === 'saved' && styles.activeContentTab]}
              onPress={() => setActiveTab('saved')}
            >
              <Bookmark size={20} color={activeTab === 'saved' ? TravelColors.primary.blue : TravelColors.neutral.gray400} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.contentTab, activeTab === 'itineraries' && styles.activeContentTab]}
              onPress={() => setActiveTab('itineraries')}
            >
              <MapIcon size={20} color={activeTab === 'itineraries' ? TravelColors.primary.blue : TravelColors.neutral.gray400} />
            </TouchableOpacity>
          </View>

          <View style={styles.postsGrid}>
            {MOCK_POSTS.map((post) => (
              <TouchableOpacity key={post.id} style={styles.postThumb}>
                <Image source={{ uri: post.media[0].url }} style={styles.postThumbImage} />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: TravelColors.neutral.gray100,
  },
  header: {
    backgroundColor: TravelColors.neutral.white,
    borderBottomWidth: 1,
    borderBottomColor: TravelColors.neutral.gray200,
  },
  headerGradient: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 24,
    fontWeight: 'bold',
    color: TravelColors.neutral.white,
  },
  settingsButton: {
    padding: 4,
  },
  profileHeader: {
    backgroundColor: TravelColors.neutral.white,
    padding: 24,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: TravelColors.neutral.gray200,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: TravelColors.primary.blue,
  },
  displayName: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 22,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    marginBottom: 4,
  },
  username: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    color: TravelColors.neutral.gray600,
    marginBottom: 12,
  },
  bio: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    color: TravelColors.neutral.black,
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 20,
    paddingHorizontal: 16,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: TravelColors.neutral.gray200,
    marginHorizontal: 8,
  },
  statNumber: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 20,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    marginBottom: 4,
  },
  statLabel: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.gray600,
  },
  editButton: {
    backgroundColor: TravelColors.primary.blue,
    paddingVertical: 12,
    paddingHorizontal: 48,
    borderRadius: 24,
  },
  editButtonText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    fontWeight: 'bold',
    color: TravelColors.neutral.white,
  },
  quickActions: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  actionCard: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  actionGradient: {
    padding: 20,
    alignItems: 'center',
  },
  actionTitle: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 16,
    fontWeight: 'bold',
    color: TravelColors.neutral.white,
    marginTop: 12,
    marginBottom: 4,
  },
  actionSubtitle: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 11,
    color: 'rgba(255,255,255,0.9)',
  },
  travelHighlights: {
    padding: 16,
    paddingTop: 8,
  },
  sectionTitle: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 16,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    marginBottom: 16,
  },
  highlightsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  highlightCard: {
    flex: 1,
    backgroundColor: TravelColors.neutral.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  highlightIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F9FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  highlightNumber: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 24,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    marginBottom: 4,
  },
  highlightLabel: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 11,
    color: TravelColors.neutral.gray600,
  },
  badgesSection: {
    padding: 16,
    paddingTop: 8,
  },
  badgeCard: {
    width: 100,
    backgroundColor: TravelColors.neutral.white,
    padding: 16,
    borderRadius: 12,
    marginRight: 12,
    alignItems: 'center',
  },
  badgeIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  badgeName: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 11,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    textAlign: 'center',
  },
  contentSection: {
    backgroundColor: TravelColors.neutral.white,
    marginTop: 8,
    paddingTop: 0,
  },
  contentTabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: TravelColors.neutral.gray200,
  },
  contentTab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeContentTab: {
    borderBottomColor: TravelColors.primary.blue,
  },
  postsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
  },
  postThumb: {
    width: POST_SIZE,
    height: POST_SIZE,
    margin: 4,
    borderRadius: 8,
    overflow: 'hidden',
  },
  postThumbImage: {
    width: '100%',
    height: '100%',
  },
});