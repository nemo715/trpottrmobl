import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Camera, Image as ImageIcon, MapPin, Tag } from 'lucide-react-native';
import { TopNavBar } from '@/components/ui/TopNavBar';
import { TravelColors } from '@/constants/Colors';
import { Button } from '@/components/ui/Button';

export default function CreateScreen() {
  const [caption, setCaption] = useState('');
  const [location, setLocation] = useState('');
  const [selectedImages, setSelectedImages] = useState<string[]>([]);

  const handlePost = () => {
    console.log('Creating post...');
  };

  return (
    <SafeAreaView style={styles.container}>
      <TopNavBar title="Create Post" />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.mediaSection}>
          <Text style={styles.sectionLabel}>Add Photos/Videos</Text>
          <View style={styles.mediaGrid}>
            <TouchableOpacity style={styles.addMediaButton}>
              <Camera size={32} color={TravelColors.primary.blue} />
              <Text style={styles.addMediaText}>Camera</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.addMediaButton}>
              <ImageIcon size={32} color={TravelColors.primary.blue} />
              <Text style={styles.addMediaText}>Gallery</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Caption</Text>
          <TextInput
            style={styles.captionInput}
            placeholder="Share your travel story..."
            value={caption}
            onChangeText={setCaption}
            multiline
            numberOfLines={4}
            placeholderTextColor={TravelColors.neutral.gray400}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Location</Text>
          <TouchableOpacity style={styles.locationButton}>
            <MapPin size={20} color={TravelColors.primary.blue} />
            <TextInput
              style={styles.locationInput}
              placeholder="Add location"
              value={location}
              onChangeText={setLocation}
              placeholderTextColor={TravelColors.neutral.gray400}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Activity Type</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {['Hiking', 'Food', 'Culture', 'Adventure', 'Beach', 'Sightseeing'].map((activity) => (
              <TouchableOpacity key={activity} style={styles.activityChip}>
                <Text style={styles.activityText}>{activity}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Privacy</Text>
          <View style={styles.privacyOptions}>
            {['Public', 'Followers', 'Tribes Only'].map((option) => (
              <TouchableOpacity key={option} style={styles.privacyOption}>
                <View style={styles.radio} />
                <Text style={styles.privacyText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <Button title="Publish Post" onPress={handlePost} size="large" />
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
  },
  headerTitle: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 24,
    fontWeight: 'bold',
    color: TravelColors.neutral.white,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    marginBottom: 12,
  },
  mediaSection: {
    marginBottom: 24,
  },
  mediaGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  addMediaButton: {
    flex: 1,
    aspectRatio: 1,
    backgroundColor: TravelColors.neutral.white,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: TravelColors.primary.blue,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addMediaText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.primary.blue,
    marginTop: 8,
    fontWeight: 'bold',
  },
  captionInput: {
    backgroundColor: TravelColors.neutral.white,
    borderRadius: 12,
    padding: 12,
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    color: TravelColors.neutral.black,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: TravelColors.neutral.white,
    borderRadius: 12,
    padding: 12,
  },
  locationInput: {
    flex: 1,
    marginLeft: 8,
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    color: TravelColors.neutral.black,
  },
  activityChip: {
    backgroundColor: TravelColors.neutral.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: TravelColors.primary.blue,
  },
  activityText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.primary.blue,
    fontWeight: 'bold',
  },
  privacyOptions: {
    backgroundColor: TravelColors.neutral.white,
    borderRadius: 12,
    padding: 12,
  },
  privacyOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: TravelColors.primary.blue,
    marginRight: 12,
  },
  privacyText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    color: TravelColors.neutral.black,
  },
  buttonContainer: {
    marginTop: 16,
    marginBottom: 32,
  },
});
