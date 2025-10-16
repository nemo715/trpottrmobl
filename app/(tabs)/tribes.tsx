import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Users, UserPlus } from 'lucide-react-native';
import { TopNavBar } from '@/components/ui/TopNavBar';
import { TravelColors } from '@/constants/Colors';
import { useTribeStore } from '@/store/tribeStore';
import { MOCK_TRIBES } from '@/utils/mockData';
import { Tribe } from '@/types/tribe';

export default function TribesScreen() {
  const [activeTab, setActiveTab] = useState<'my' | 'discover' | 'create'>('my');
  const { tribes, myTribes, setTribes, joinTribe, leaveTribe } = useTribeStore();

  useEffect(() => {
    setTribes(MOCK_TRIBES);
  }, []);

  const TribeCard = ({ tribe }: { tribe: Tribe }) => (
    <TouchableOpacity style={styles.tribeCard}>
      <Image source={{ uri: tribe.coverImage }} style={styles.tribeCover} />
      <View style={styles.tribeContent}>
        <Text style={styles.tribeName}>{tribe.name}</Text>
        <Text style={styles.tribeDescription} numberOfLines={2}>
          {tribe.description}
        </Text>
        <View style={styles.tribeStats}>
          <View style={styles.statItem}>
            <Users size={14} color={TravelColors.neutral.gray600} />
            <Text style={styles.statText}>{tribe.memberCount} members</Text>
          </View>
          <View style={[styles.activityBadge, { backgroundColor: getActivityColor(tribe.activityLevel) }]}>
            <Text style={styles.activityText}>{tribe.activityLevel}</Text>
          </View>
        </View>
        <TouchableOpacity
          style={[styles.actionButton, tribe.isMember && styles.actionButtonJoined]}
          onPress={() => tribe.isMember ? leaveTribe(tribe.id) : joinTribe(tribe.id)}
        >
          <Text style={[styles.actionButtonText, tribe.isMember && styles.actionButtonTextJoined]}>
            {tribe.isMember ? 'Joined' : 'Join Tribe'}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const getActivityColor = (level: string) => {
    switch (level) {
      case 'high':
        return TravelColors.accent.green;
      case 'medium':
        return TravelColors.semantic.warning;
      case 'low':
        return TravelColors.neutral.gray400;
      default:
        return TravelColors.neutral.gray400;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <TopNavBar title="Tribes" />

      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'my' && styles.activeTab]}
          onPress={() => setActiveTab('my')}
        >
          <Text style={[styles.tabText, activeTab === 'my' && styles.activeTabText]}>
            My Tribes
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'discover' && styles.activeTab]}
          onPress={() => setActiveTab('discover')}
        >
          <Text style={[styles.tabText, activeTab === 'discover' && styles.activeTabText]}>
            Discover
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'create' && styles.activeTab]}
          onPress={() => setActiveTab('create')}
        >
          <Text style={[styles.tabText, activeTab === 'create' && styles.activeTabText]}>
            Create
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'create' ? (
        <ScrollView style={styles.createContainer}>
          <View style={styles.createContent}>
            <UserPlus size={64} color={TravelColors.primary.blue} />
            <Text style={styles.createTitle}>Create Your Tribe</Text>
            <Text style={styles.createDescription}>
              Build a community of travelers who share your interests and passions
            </Text>
            <TouchableOpacity style={styles.createButton}>
              <LinearGradient
                colors={[TravelColors.primary.blue, TravelColors.primary.cyan]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.createButtonGradient}
              >
                <Text style={styles.createButtonText}>Start Creating</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </ScrollView>
      ) : (
        <FlatList
          data={activeTab === 'my' ? tribes.filter(t => t.isMember) : tribes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <TribeCard tribe={item} />}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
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
  },
  headerTitle: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 24,
    fontWeight: 'bold',
    color: TravelColors.neutral.white,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: TravelColors.neutral.white,
    borderBottomWidth: 1,
    borderBottomColor: TravelColors.neutral.gray200,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: TravelColors.primary.blue,
  },
  tabText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    color: TravelColors.neutral.gray600,
  },
  activeTabText: {
    color: TravelColors.primary.blue,
    fontWeight: 'bold',
  },
  listContent: {
    padding: 16,
  },
  tribeCard: {
    backgroundColor: TravelColors.neutral.white,
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
  },
  tribeCover: {
    width: '100%',
    height: 150,
    backgroundColor: TravelColors.neutral.gray200,
  },
  tribeContent: {
    padding: 16,
  },
  tribeName: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 18,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    marginBottom: 8,
  },
  tribeDescription: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.gray600,
    marginBottom: 12,
  },
  tribeStats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.gray600,
    marginLeft: 4,
  },
  activityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activityText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 10,
    color: TravelColors.neutral.white,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  actionButton: {
    backgroundColor: TravelColors.primary.blue,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionButtonJoined: {
    backgroundColor: TravelColors.neutral.gray200,
  },
  actionButtonText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    fontWeight: 'bold',
    color: TravelColors.neutral.white,
  },
  actionButtonTextJoined: {
    color: TravelColors.neutral.gray600,
  },
  createContainer: {
    flex: 1,
  },
  createContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    marginTop: 100,
  },
  createTitle: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 24,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    marginTop: 24,
    marginBottom: 12,
    textAlign: 'center',
  },
  createDescription: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    color: TravelColors.neutral.gray600,
    textAlign: 'center',
    marginBottom: 32,
  },
  createButton: {
    width: '100%',
  },
  createButtonGradient: {
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  createButtonText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 16,
    fontWeight: 'bold',
    color: TravelColors.neutral.white,
  },
});
