import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Heart, MessageCircle, Send, Bookmark } from 'lucide-react-native';
import { Post } from '@/types/post';
import { TravelColors } from '@/constants/Colors';

interface PostCardProps {
  post: Post;
  onLike: () => void;
  onComment: () => void;
  onShare: () => void;
  onSave: () => void;
  onPress: () => void;
}

export const PostCard: React.FC<PostCardProps> = ({
  post,
  onLike,
  onComment,
  onShare,
  onSave,
  onPress,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.header} onPress={onPress}>
        <Image source={{ uri: post.author.avatar }} style={styles.avatar} />
        <View style={styles.headerText}>
          <Text style={styles.displayName}>{post.author.displayName}</Text>
          <Text style={styles.location}>
            {post.location.city}, {post.location.country}
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
        <Image source={{ uri: post.media[0].url }} style={styles.postImage} />
      </TouchableOpacity>

      <View style={styles.actions}>
        <View style={styles.leftActions}>
          <TouchableOpacity onPress={onLike} style={styles.actionButton}>
            <Heart
              size={24}
              color={post.isLiked ? TravelColors.semantic.error : TravelColors.neutral.black}
              fill={post.isLiked ? TravelColors.semantic.error : 'none'}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={onComment} style={styles.actionButton}>
            <MessageCircle size={24} color={TravelColors.neutral.black} />
          </TouchableOpacity>
          <TouchableOpacity onPress={onShare} style={styles.actionButton}>
            <Send size={24} color={TravelColors.neutral.black} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={onSave}>
          <Bookmark
            size={24}
            color={post.isSaved ? TravelColors.primary.blue : TravelColors.neutral.black}
            fill={post.isSaved ? TravelColors.primary.blue : 'none'}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.likes}>{post.likes.toLocaleString()} likes</Text>
        <Text style={styles.caption}>
          <Text style={styles.username}>{post.author.username}</Text> {post.caption}
        </Text>
        {post.comments.length > 0 && (
          <TouchableOpacity onPress={onComment}>
            <Text style={styles.viewComments}>
              View all {post.comments.length} comments
            </Text>
          </TouchableOpacity>
        )}
        <Text style={styles.timestamp}>
          {new Date(post.timestamp).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
          })}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: TravelColors.neutral.white,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  displayName: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
  },
  location: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.gray600,
  },
  postImage: {
    width: '100%',
    height: 400,
    backgroundColor: TravelColors.neutral.gray200,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingTop: 12,
  },
  leftActions: {
    flexDirection: 'row',
  },
  actionButton: {
    marginRight: 16,
  },
  content: {
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 12,
  },
  likes: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    marginBottom: 4,
  },
  caption: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    color: TravelColors.neutral.black,
    marginBottom: 4,
  },
  username: {
    fontWeight: 'bold',
  },
  viewComments: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    color: TravelColors.neutral.gray600,
    marginBottom: 4,
  },
  timestamp: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.gray400,
  },
});
