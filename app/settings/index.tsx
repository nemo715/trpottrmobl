import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  User,
  Bell,
  Lock,
  Globe,
  HelpCircle,
  Info,
  LogOut,
  ChevronRight,
} from 'lucide-react-native';
import { TravelColors } from '@/constants/Colors';

export default function SettingsScreen() {
  const router = useRouter();
  const [pushNotifications, setPushNotifications] = React.useState(true);
  const [emailNotifications, setEmailNotifications] = React.useState(false);
  const [locationServices, setLocationServices] = React.useState(true);

  const SettingItem = ({
    icon: Icon,
    title,
    subtitle,
    onPress,
    showToggle,
    toggleValue,
    onToggleChange,
  }: any) => (
    <TouchableOpacity
      style={styles.settingItem}
      onPress={onPress}
      disabled={showToggle}
    >
      <View style={styles.settingLeft}>
        <View style={styles.iconContainer}>
          <Icon size={20} color={TravelColors.primary.blue} />
        </View>
        <View style={styles.settingText}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {showToggle ? (
        <Switch
          value={toggleValue}
          onValueChange={onToggleChange}
          trackColor={{
            false: TravelColors.neutral.gray400,
            true: TravelColors.primary.blue,
          }}
          thumbColor={TravelColors.neutral.white}
        />
      ) : (
        <ChevronRight size={20} color={TravelColors.neutral.gray400} />
      )}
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
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.sectionContent}>
            <SettingItem
              icon={User}
              title="Edit Profile"
              subtitle="Name, bio, avatar"
              onPress={() => router.push('/edit-profile')}
            />
            <SettingItem
              icon={Lock}
              title="Privacy & Security"
              subtitle="Password, two-factor authentication"
              onPress={() => console.log('Privacy')}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <View style={styles.sectionContent}>
            <SettingItem
              icon={Bell}
              title="Push Notifications"
              showToggle
              toggleValue={pushNotifications}
              onToggleChange={setPushNotifications}
            />
            <SettingItem
              icon={Bell}
              title="Email Notifications"
              showToggle
              toggleValue={emailNotifications}
              onToggleChange={setEmailNotifications}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.sectionContent}>
            <SettingItem
              icon={Globe}
              title="Language"
              subtitle="English"
              onPress={() => console.log('Language')}
            />
            <SettingItem
              icon={Globe}
              title="Location Services"
              showToggle
              toggleValue={locationServices}
              onToggleChange={setLocationServices}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.sectionContent}>
            <SettingItem
              icon={HelpCircle}
              title="Help & Support"
              onPress={() => console.log('Help')}
            />
            <SettingItem
              icon={Info}
              title="About TripOtter"
              subtitle="Version 1.0.0"
              onPress={() => console.log('About')}
            />
          </View>
        </View>

        <TouchableOpacity style={styles.logoutButton}>
          <LogOut size={20} color={TravelColors.semantic.error} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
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
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    fontWeight: 'bold',
    color: TravelColors.neutral.gray600,
    textTransform: 'uppercase',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  sectionContent: {
    backgroundColor: TravelColors.neutral.white,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: TravelColors.neutral.gray200,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F9FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    marginBottom: 2,
  },
  settingSubtitle: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.gray600,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: TravelColors.neutral.white,
    margin: 16,
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  logoutText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    fontWeight: 'bold',
    color: TravelColors.semantic.error,
  },
});
