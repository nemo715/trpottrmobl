import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Heart, MessageCircle, UserPlus, MapPin } from 'lucide-react-native';
import { TravelColors } from '@/constants/Colors';
import { MOCK_USERS } from '@/utils/mockData';

interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention';
  user: typeof MOCK_USERS[0];
  content: string;
  timestamp: Date;
  read: boolean;
}

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    type: 'like',
    user: MOCK_USERS[1],
    content: 'liked your post',
    timestamp: new Date(Date.now() - 3600000),
    read: false,
  },
  {
    id: '2',
    type: 'comment',
    user: MOCK_USERS[2],
    content: 'commented: "Amazing view! 😍"',
    timestamp: new Date(Date.now() - 7200000),
    read: false,
  },
  {
    id: '3',
    type: 'follow',
    user: MOCK_USERS[3],
    content: 'started following you',
    timestamp: new Date(Date.now() - 86400000),
    read: true,
  },
  {
    id: '4',
    type: 'mention',
    user: MOCK_USERS[4],
    content: 'mentioned you in a post',
    timestamp: new Date(Date.now() - 172800000),
    read: true,
  },
];

export default function NotificationsScreen() {
  const router = useRouter();

  const getIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <Heart size={20} color={TravelColors.semantic.error} fill={TravelColors.semantic.error} />;
      case 'comment':
        return <MessageCircle size={20} color={TravelColors.primary.blue} />;
      case 'follow':
        return <UserPlus size={20} color={TravelColors.accent.green} />;
      case 'mention':
        return <MapPin size={20} color={TravelColors.accent.purple} />;
      default:
        return null;
    }
  };

  const renderNotification = ({ item }: { item: Notification }) => (
    <TouchableOpacity
      style={[styles.notificationItem, !item.read && styles.unreadItem]}
    >
      <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
      <View style={styles.contentContainer}>
        <View style={styles.textContainer}>
          <Text style={styles.username}>{item.user.displayName}</Text>
          <Text style={styles.content}> {item.content}</Text>
        </View>
        <Text style={styles.timestamp}>
          {formatTimestamp(item.timestamp)}
        </Text>
      </View>
      <View style={styles.iconContainer}>
        {getIcon(item.type)}
      </View>
    </TouchableOpacity>
  );

  const formatTimestamp = (date: Date) => {
    const diff = Date.now() - date.getTime();
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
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
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={styles.placeholder} />
      </View>

      <FlatList
        data={MOCK_NOTIFICATIONS}
        keyExtractor={(item) => item.id}
        renderItem={renderNotification}
        showsVerticalScrollIndicator={false}
      />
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
  notificationItem: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: TravelColors.neutral.white,
    borderBottomWidth: 1,
    borderBottomColor: TravelColors.neutral.gray200,
  },
  unreadItem: {
    backgroundColor: '#F0F9FF',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  contentContainer: {
    flex: 1,
  },
  textContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 4,
  },
  username: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
  },
  content: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    color: TravelColors.neutral.gray600,
  },
  timestamp: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.gray400,
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
});
