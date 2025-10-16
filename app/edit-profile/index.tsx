import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, Camera } from 'lucide-react-native';
import { TravelColors } from '@/constants/Colors';
import { getCurrentUser } from '@/utils/mockData';
import { Button } from '@/components/ui/Button';
import { TRAVEL_STYLES, TRAVEL_INTERESTS } from '@/constants/TravelData';

export default function EditProfileScreen() {
  const router = useRouter();
  const user = getCurrentUser();

  const [displayName, setDisplayName] = useState(user.displayName);
  const [username, setUsername] = useState(user.username);
  const [bio, setBio] = useState(user.bio);
  const [selectedStyles, setSelectedStyles] = useState<string[]>(user.preferences.travelStyle);
  const [selectedInterests, setSelectedInterests] = useState<string[]>(user.preferences.interests);

  const toggleSelection = (item: string, list: string[], setList: (list: string[]) => void) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <ArrowLeft size={24} color={TravelColors.neutral.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.avatarSection}>
          <View style={styles.avatarContainer}>
            <Image source={{ uri: user.avatar }} style={styles.avatar} />
            <TouchableOpacity style={styles.cameraButton}>
              <LinearGradient
                colors={[TravelColors.primary.blue, TravelColors.primary.cyan]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.cameraGradient}
              >
                <Camera size={16} color={TravelColors.neutral.white} />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Display Name</Text>
            <TextInput
              style={styles.input}
              value={displayName}
              onChangeText={setDisplayName}
              placeholder="Your display name"
              placeholderTextColor={TravelColors.neutral.gray400}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Username</Text>
            <TextInput
              style={styles.input}
              value={username}
              onChangeText={setUsername}
              placeholder="@username"
              placeholderTextColor={TravelColors.neutral.gray400}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Bio</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={bio}
              onChangeText={setBio}
              placeholder="Tell us about yourself..."
              placeholderTextColor={TravelColors.neutral.gray400}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Travel Style</Text>
            <View style={styles.chipContainer}>
              {TRAVEL_STYLES.map((style) => (
                <TouchableOpacity
                  key={style}
                  style={[
                    styles.chip,
                    selectedStyles.includes(style) && styles.chipSelected,
                  ]}
                  onPress={() => toggleSelection(style, selectedStyles, setSelectedStyles)}
                >
                  <Text
                    style={[
                      styles.chipText,
                      selectedStyles.includes(style) && styles.chipTextSelected,
                    ]}
                  >
                    {style}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Interests</Text>
            <View style={styles.chipContainer}>
              {TRAVEL_INTERESTS.map((interest) => (
                <TouchableOpacity
                  key={interest}
                  style={[
                    styles.chip,
                    selectedInterests.includes(interest) && styles.chipSelected,
                  ]}
                  onPress={() => toggleSelection(interest, selectedInterests, setSelectedInterests)}
                >
                  <Text
                    style={[
                      styles.chipText,
                      selectedInterests.includes(interest) && styles.chipTextSelected,
                    ]}
                  >
                    {interest}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <Button
            title="Save Changes"
            onPress={() => {
              console.log('Saving changes...');
              router.back();
            }}
            size="large"
            style={styles.saveButton}
          />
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
  avatarSection: {
    alignItems: 'center',
    paddingVertical: 32,
    backgroundColor: TravelColors.neutral.white,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  cameraGradient: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: TravelColors.neutral.white,
  },
  form: {
    padding: 16,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    marginBottom: 8,
  },
  input: {
    backgroundColor: TravelColors.neutral.white,
    borderRadius: 12,
    padding: 16,
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    color: TravelColors.neutral.black,
    borderWidth: 1,
    borderColor: TravelColors.neutral.gray200,
  },
  textArea: {
    minHeight: 100,
    paddingTop: 16,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: TravelColors.neutral.white,
    borderWidth: 1,
    borderColor: TravelColors.neutral.gray200,
  },
  chipSelected: {
    backgroundColor: TravelColors.primary.blue,
    borderColor: TravelColors.primary.blue,
  },
  chipText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.gray600,
  },
  chipTextSelected: {
    color: TravelColors.neutral.white,
    fontWeight: 'bold',
  },
  saveButton: {
    marginTop: 16,
    marginBottom: 32,
  },
});
