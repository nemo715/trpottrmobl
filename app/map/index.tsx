import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, MapPin, ListFilter as Filter } from 'lucide-react-native';
import { TravelColors } from '@/constants/Colors';
import { POPULAR_LOCATIONS } from '@/constants/Locations';

export default function MapScreen() {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'visited' | 'saved' | 'friends'>('all');

  const filters = [
    { key: 'all', label: 'All Places' },
    { key: 'visited', label: 'Visited' },
    { key: 'saved', label: 'Saved' },
    { key: 'friends', label: 'Friends' },
  ];

  const LocationCard = ({ location }: any) => (
    <TouchableOpacity style={styles.locationCard}>
      <View style={styles.locationInfo}>
        <MapPin size={20} color={TravelColors.primary.blue} />
        <View style={styles.locationText}>
          <Text style={styles.locationName}>{location.name}</Text>
          <Text style={styles.locationCity}>
            {location.city}, {location.country}
          </Text>
        </View>
      </View>
      <View style={styles.locationBadge}>
        <Text style={styles.locationBadgeText}>Visited</Text>
      </View>
    </TouchableOpacity>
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
        <Text style={styles.headerTitle}>Map</Text>
        <TouchableOpacity style={styles.filterButton}>
          <Filter size={24} color={TravelColors.neutral.black} />
        </TouchableOpacity>
      </View>

      <View style={styles.mapPlaceholder}>
        <View style={styles.mapOverlay}>
          <MapPin size={48} color={TravelColors.primary.blue} />
          <Text style={styles.mapText}>Interactive Map View</Text>
          <Text style={styles.mapSubtext}>
            {POPULAR_LOCATIONS.length} locations to explore
          </Text>
        </View>

        <View style={styles.pinContainer}>
          {[
            { top: '20%', left: '30%' },
            { top: '40%', left: '70%' },
            { top: '60%', left: '40%' },
            { top: '50%', left: '20%' },
            { top: '70%', left: '60%' },
            { top: '30%', left: '80%' },
          ].map((position, index) => (
            <View
              key={index}
              style={[
                styles.mapPin,
                { top: position.top, left: position.left },
              ]}
            >
              <View style={styles.mapPinInner}>
                <MapPin size={16} color={TravelColors.neutral.white} />
              </View>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter.key}
              style={[
                styles.filterChip,
                selectedFilter === filter.key && styles.filterChipActive,
              ]}
              onPress={() => setSelectedFilter(filter.key as any)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  selectedFilter === filter.key && styles.filterChipTextActive,
                ]}
              >
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.locationsSection}>
        <Text style={styles.sectionTitle}>Your Locations</Text>
        <ScrollView showsVerticalScrollIndicator={false}>
          {POPULAR_LOCATIONS.slice(0, 8).map((location) => (
            <LocationCard key={location.id} location={location} />
          ))}
        </ScrollView>
      </View>

      <View style={styles.statsBar}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{POPULAR_LOCATIONS.length}</Text>
          <Text style={styles.statLabel}>Places</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>47</Text>
          <Text style={styles.statLabel}>Countries</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>132</Text>
          <Text style={styles.statLabel}>Cities</Text>
        </View>
      </View>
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
  filterButton: {
    padding: 4,
  },
  mapPlaceholder: {
    height: 300,
    backgroundColor: '#E0F2FE',
    position: 'relative',
    overflow: 'hidden',
  },
  mapOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(224, 242, 254, 0.9)',
  },
  mapText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 18,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    marginTop: 16,
  },
  mapSubtext: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    color: TravelColors.neutral.gray600,
    marginTop: 4,
  },
  pinContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  mapPin: {
    position: 'absolute',
    width: 40,
    height: 40,
  },
  mapPinInner: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: TravelColors.primary.blue,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: TravelColors.neutral.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  filtersContainer: {
    backgroundColor: TravelColors.neutral.white,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: TravelColors.neutral.gray200,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: TravelColors.neutral.gray100,
    marginRight: 8,
  },
  filterChipActive: {
    backgroundColor: TravelColors.primary.blue,
  },
  filterChipText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.gray600,
    fontWeight: 'bold',
  },
  filterChipTextActive: {
    color: TravelColors.neutral.white,
  },
  locationsSection: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 16,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    marginBottom: 12,
  },
  locationCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: TravelColors.neutral.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  locationText: {
    marginLeft: 12,
    flex: 1,
  },
  locationName: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    marginBottom: 2,
  },
  locationCity: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.gray600,
  },
  locationBadge: {
    backgroundColor: '#F0F9FF',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  locationBadgeText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 10,
    color: TravelColors.primary.blue,
    fontWeight: 'bold',
  },
  statsBar: {
    flexDirection: 'row',
    backgroundColor: TravelColors.neutral.white,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: TravelColors.neutral.gray200,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 20,
    fontWeight: 'bold',
    color: TravelColors.primary.blue,
    marginBottom: 4,
  },
  statLabel: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.gray600,
  },
  statDivider: {
    width: 1,
    backgroundColor: TravelColors.neutral.gray200,
  },
});
