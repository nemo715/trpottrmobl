import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFonts, SpaceMono_400Regular } from '@expo-google-fonts/space-mono';
import { SplashScreen } from 'expo-router';
import { PostCard } from '@/components/travel/PostCard';
import { TopNavBar } from '@/components/ui/TopNavBar';
import { usePostStore } from '@/store/postStore';
import { MOCK_POSTS, MOCK_STORIES } from '@/utils/mockData';
import { TravelColors } from '@/constants/Colors';
import { Story } from '@/types/post';

SplashScreen.preventAutoHideAsync();

export default function HomeScreen() {
  const [fontsLoaded] = useFonts({ SpaceMono_400Regular });
  const { posts, setPosts, likePost, savePost } = usePostStore();
  const [stories, setStories] = useState<Story[]>(MOCK_STORIES);

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  useEffect(() => {
    setPosts(MOCK_POSTS);
  }, []);

  if (!fontsLoaded) {
    return null;
  }

  const StoryCircle = ({ story }: { story: Story }) => (
    <TouchableOpacity style={styles.storyContainer}>
      <LinearGradient
        colors={
          story.isViewed
            ? [TravelColors.neutral.gray400, TravelColors.neutral.gray400]
            : [TravelColors.primary.blue, TravelColors.primary.cyan]
        }
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.storyGradient}
      >
        <View style={styles.storyInner}>
          <Image source={{ uri: story.author.avatar }} style={styles.storyImage} />
        </View>
      </LinearGradient>
      <Text style={styles.storyUsername}>{story.author.username}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <TopNavBar />

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PostCard
            post={item}
            onLike={() => likePost(item.id)}
            onComment={() => console.log('Comment', item.id)}
            onShare={() => console.log('Share', item.id)}
            onSave={() => savePost(item.id)}
            onPress={() => console.log('View post', item.id)}
          />
        )}
        ListHeaderComponent={
          <View style={styles.storiesSection}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {stories.map((story) => (
                <StoryCircle key={story.id} story={story} />
              ))}
            </ScrollView>
          </View>
        }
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
  storiesSection: {
    backgroundColor: TravelColors.neutral.white,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: TravelColors.neutral.gray200,
    marginBottom: 8,
  },
  storyContainer: {
    alignItems: 'center',
    marginHorizontal: 8,
  },
  storyGradient: {
    width: 70,
    height: 70,
    borderRadius: 35,
    padding: 2,
    marginBottom: 4,
  },
  storyInner: {
    width: '100%',
    height: '100%',
    borderRadius: 33,
    backgroundColor: TravelColors.neutral.white,
    padding: 2,
  },
  storyImage: {
    width: '100%',
    height: '100%',
    borderRadius: 31,
  },
  storyUsername: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 10,
    color: TravelColors.neutral.gray600,
    maxWidth: 70,
    textAlign: 'center',
  },
});
