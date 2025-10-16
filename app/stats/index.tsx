import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  TrendingUp,
  Target,
  Award,
  Plane,
  Mountain,
  Camera,
} from 'lucide-react-native';
import { TravelColors } from '@/constants/Colors';
import { getCurrentUser } from '@/utils/mockData';

const { width } = Dimensions.get('window');

export default function StatsScreen() {
  const router = useRouter();
  const user = getCurrentUser();
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year' | 'all'>('year');

  const periods = [
    { key: 'week', label: 'Week' },
    { key: 'month', label: 'Month' },
    { key: 'year', label: 'Year' },
    { key: 'all', label: 'All Time' },
  ];

  const StatCard = ({ icon: Icon, label, value, unit, gradient }: any) => (
    <View style={styles.statCard}>
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.statGradient}
      >
        <Icon size={24} color={TravelColors.neutral.white} />
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statUnit}>{unit}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </LinearGradient>
    </View>
  );

  const GoalCard = ({ title, current, target, icon: Icon }: any) => {
    const progress = (current / target) * 100;
    return (
      <View style={styles.goalCard}>
        <View style={styles.goalHeader}>
          <View style={styles.goalIcon}>
            <Icon size={20} color={TravelColors.primary.blue} />
          </View>
          <View style={styles.goalText}>
            <Text style={styles.goalTitle}>{title}</Text>
            <Text style={styles.goalProgress}>
              {current} / {target}
            </Text>
          </View>
        </View>
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${Math.min(progress, 100)}%` }]} />
        </View>
      </View>
    );
  };

  const AchievementBadge = ({ icon, title, unlocked }: any) => (
    <View style={[styles.achievementBadge, !unlocked && styles.achievementLocked]}>
      <Text style={styles.achievementIcon}>{icon}</Text>
      <Text style={styles.achievementTitle}>{title}</Text>
      {!unlocked && (
        <View style={styles.lockedOverlay}>
          <Text style={styles.lockedText}>🔒</Text>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ArrowLeft size={24} color={TravelColors.neutral.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Travel Statistics</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.periodSelector}>
          {periods.map((period) => (
            <TouchableOpacity
              key={period.key}
              style={[
                styles.periodButton,
                selectedPeriod === period.key && styles.periodButtonActive,
              ]}
              onPress={() => setSelectedPeriod(period.key as any)}
            >
              <Text
                style={[
                  styles.periodText,
                  selectedPeriod === period.key && styles.periodTextActive,
                ]}
              >
                {period.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Overview</Text>
          <View style={styles.statsGrid}>
            <StatCard
              icon={MapPin}
              label="Countries"
              value={user.stats.countriesVisited}
              unit="visited"
              gradient={[TravelColors.primary.blue, TravelColors.primary.cyan]}
            />
            <StatCard
              icon={Calendar}
              label="Total Trips"
              value={user.stats.totalTrips}
              unit="completed"
              gradient={[TravelColors.accent.green, TravelColors.accent.gold]}
            />
            <StatCard
              icon={TrendingUp}
              label="Distance"
              value="47.2K"
              unit="km traveled"
              gradient={[TravelColors.accent.purple, '#E91E63']}
            />
            <StatCard
              icon={Camera}
              label="Photos"
              value={user.stats.postsCount}
              unit="shared"
              gradient={['#FF6B35', '#FF9F68']}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>2025 Goals</Text>
          <View style={styles.goalsContainer}>
            <GoalCard
              title="Visit 10 new countries"
              current={3}
              target={10}
              icon={MapPin}
            />
            <GoalCard
              title="Complete 20 trips"
              current={12}
              target={20}
              icon={Plane}
            />
            <GoalCard
              title="Climb 5 mountains"
              current={2}
              target={5}
              icon={Mountain}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achievementsGrid}>
            <AchievementBadge icon="🌍" title="Globe Trotter" unlocked={true} />
            <AchievementBadge icon="🗺️" title="Explorer" unlocked={true} />
            <AchievementBadge icon="📸" title="Photographer" unlocked={true} />
            <AchievementBadge icon="🏔️" title="Mountaineer" unlocked={false} />
            <AchievementBadge icon="🏖️" title="Beach Lover" unlocked={true} />
            <AchievementBadge icon="🍜" title="Foodie" unlocked={true} />
            <AchievementBadge icon="✈️" title="Frequent Flyer" unlocked={false} />
            <AchievementBadge icon="🎒" title="Backpacker" unlocked={true} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Activity Timeline</Text>
          <View style={styles.timelineContainer}>
            {[
              { month: 'Jan', trips: 3 },
              { month: 'Feb', trips: 2 },
              { month: 'Mar', trips: 5 },
              { month: 'Apr', trips: 4 },
              { month: 'May', trips: 6 },
              { month: 'Jun', trips: 3 },
              { month: 'Jul', trips: 7 },
              { month: 'Aug', trips: 5 },
              { month: 'Sep', trips: 4 },
              { month: 'Oct', trips: 2 },
            ].map((item) => (
              <View key={item.month} style={styles.timelineItem}>
                <View style={[styles.timelineBar, { height: item.trips * 15 }]} />
                <Text style={styles.timelineLabel}>{item.month}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Destinations</Text>
          <View style={styles.destinationsContainer}>
            {['Tokyo, Japan', 'Paris, France', 'Bali, Indonesia', 'New York, USA', 'Dubai, UAE'].map(
              (destination, index) => (
                <View key={destination} style={styles.destinationItem}>
                  <Text style={styles.destinationRank}>{index + 1}</Text>
                  <Text style={styles.destinationName}>{destination}</Text>
                  <View style={styles.destinationBadge}>
                    <Text style={styles.destinationVisits}>{5 - index} visits</Text>
                  </View>
                </View>
              )
            )}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: TravelColors.neutral.white,
    borderBottomWidth: 1,
    borderBottomColor: TravelColors.neutral.gray200,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 18,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
  },
  placeholder: {
    width: 32,
  },
  periodSelector: {
    flexDirection: 'row',
    padding: 16,
    gap: 8,
    backgroundColor: TravelColors.neutral.white,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: TravelColors.neutral.gray100,
    alignItems: 'center',
  },
  periodButtonActive: {
    backgroundColor: TravelColors.primary.blue,
  },
  periodText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.gray600,
    fontWeight: 'bold',
  },
  periodTextActive: {
    color: TravelColors.neutral.white,
  },
  section: {
    marginTop: 16,
    paddingBottom: 16,
  },
  sectionTitle: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 16,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
  },
  statCard: {
    width: (width - 48) / 2,
    padding: 4,
  },
  statGradient: {
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  statValue: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 32,
    fontWeight: 'bold',
    color: TravelColors.neutral.white,
    marginTop: 8,
  },
  statUnit: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
  },
  statLabel: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.white,
    fontWeight: 'bold',
    marginTop: 4,
  },
  goalsContainer: {
    paddingHorizontal: 16,
    gap: 12,
  },
  goalCard: {
    backgroundColor: TravelColors.neutral.white,
    borderRadius: 12,
    padding: 16,
  },
  goalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  goalIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F9FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  goalText: {
    flex: 1,
  },
  goalTitle: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    marginBottom: 2,
  },
  goalProgress: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.gray600,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: TravelColors.neutral.gray200,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: TravelColors.primary.blue,
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
  },
  achievementBadge: {
    width: (width - 64) / 4,
    margin: 4,
    padding: 12,
    backgroundColor: TravelColors.neutral.white,
    borderRadius: 12,
    alignItems: 'center',
    position: 'relative',
  },
  achievementLocked: {
    opacity: 0.5,
  },
  achievementIcon: {
    fontSize: 32,
    marginBottom: 4,
  },
  achievementTitle: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 10,
    color: TravelColors.neutral.black,
    textAlign: 'center',
  },
  lockedOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: TravelColors.neutral.gray600,
    borderRadius: 12,
    padding: 4,
  },
  lockedText: {
    fontSize: 12,
  },
  timelineContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    paddingVertical: 24,
    backgroundColor: TravelColors.neutral.white,
    marginHorizontal: 16,
    borderRadius: 12,
    height: 200,
  },
  timelineItem: {
    alignItems: 'center',
    gap: 8,
  },
  timelineBar: {
    width: 20,
    backgroundColor: TravelColors.primary.blue,
    borderRadius: 10,
  },
  timelineLabel: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 10,
    color: TravelColors.neutral.gray600,
  },
  destinationsContainer: {
    paddingHorizontal: 16,
    gap: 8,
  },
  destinationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: TravelColors.neutral.white,
    borderRadius: 12,
    padding: 16,
  },
  destinationRank: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 20,
    fontWeight: 'bold',
    color: TravelColors.primary.blue,
    marginRight: 16,
    width: 32,
  },
  destinationName: {
    flex: 1,
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    color: TravelColors.neutral.black,
    fontWeight: 'bold',
  },
  destinationBadge: {
    backgroundColor: '#F0F9FF',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  destinationVisits: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.primary.blue,
    fontWeight: 'bold',
  },
});
