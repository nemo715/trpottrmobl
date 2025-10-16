import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Bot, Send, Search } from 'lucide-react-native';
import { TravelColors } from '@/constants/Colors';
import { MOCK_USERS } from '@/utils/mockData';
import { AIMessage } from '@/types/message';

export default function MessagesScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'conversations' | 'cappy'>('conversations');
  const [cappyMessages, setCappyMessages] = useState<AIMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hi! I\'m Cappy, your AI travel assistant. How can I help you plan your next adventure?',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const conversations = MOCK_USERS.map((user) => ({
    id: user.id,
    user,
    lastMessage: 'Hey! How was your trip to Bali?',
    timestamp: new Date(),
    unread: Math.random() > 0.5,
  }));

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage: AIMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputText,
      timestamp: new Date(),
    };

    setCappyMessages([...cappyMessages, userMessage]);
    setInputText('');

    setTimeout(() => {
      const botResponse: AIMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'That sounds amazing! I can help you with itinerary planning, destination recommendations, and travel tips. What would you like to know?',
        timestamp: new Date(),
      };
      setCappyMessages((prev) => [...prev, botResponse]);
    }, 1000);
  };

  const renderConversationItem = ({ item }: any) => (
    <TouchableOpacity style={styles.conversationItem}>
      <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
      <View style={styles.conversationContent}>
        <View style={styles.conversationHeader}>
          <Text style={styles.conversationName}>{item.user.displayName}</Text>
          <Text style={styles.conversationTime}>2h</Text>
        </View>
        <Text style={styles.conversationMessage} numberOfLines={1}>
          {item.lastMessage}
        </Text>
      </View>
      {item.unread && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );

  const renderCappyMessage = ({ item }: { item: AIMessage }) => (
    <View
      style={[
        styles.messageContainer,
        item.role === 'user' ? styles.userMessage : styles.assistantMessage,
      ]}
    >
      {item.role === 'assistant' && (
        <View style={styles.botIconContainer}>
          <Bot size={20} color={TravelColors.primary.blue} />
        </View>
      )}
      <View
        style={[
          styles.messageBubble,
          item.role === 'user' ? styles.userBubble : styles.assistantBubble,
        ]}
      >
        <Text
          style={[
            styles.messageText,
            item.role === 'user' ? styles.userText : styles.assistantText,
          ]}
        >
          {item.content}
        </Text>
      </View>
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
        <Text style={styles.headerTitle}>Messages</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'conversations' && styles.activeTab]}
          onPress={() => setActiveTab('conversations')}
        >
          <Text
            style={[styles.tabText, activeTab === 'conversations' && styles.activeTabText]}
          >
            Conversations
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'cappy' && styles.activeTab]}
          onPress={() => setActiveTab('cappy')}
        >
          <Bot size={16} color={activeTab === 'cappy' ? TravelColors.primary.blue : TravelColors.neutral.gray600} />
          <Text
            style={[styles.tabText, activeTab === 'cappy' && styles.activeTabText]}
          >
            Cappy AI
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'conversations' ? (
        <>
          <View style={styles.searchContainer}>
            <View style={styles.searchBar}>
              <Search size={20} color={TravelColors.neutral.gray400} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search conversations..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholderTextColor={TravelColors.neutral.gray400}
              />
            </View>
          </View>
          <FlatList
            data={conversations}
            keyExtractor={(item) => item.id}
            renderItem={renderConversationItem}
            style={styles.list}
          />
        </>
      ) : (
        <View style={styles.cappyContainer}>
          <FlatList
            data={cappyMessages}
            keyExtractor={(item) => item.id}
            renderItem={renderCappyMessage}
            style={styles.cappyMessages}
            contentContainerStyle={styles.cappyMessagesContent}
          />
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Ask Cappy anything about travel..."
              value={inputText}
              onChangeText={setInputText}
              placeholderTextColor={TravelColors.neutral.gray400}
            />
            <TouchableOpacity style={styles.sendButton} onPress={handleSendMessage}>
              <Send size={20} color={TravelColors.neutral.white} />
            </TouchableOpacity>
          </View>
        </View>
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
  tabBar: {
    flexDirection: 'row',
    backgroundColor: TravelColors.neutral.white,
    borderBottomWidth: 1,
    borderBottomColor: TravelColors.neutral.gray200,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 6,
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
  searchContainer: {
    padding: 16,
    backgroundColor: TravelColors.neutral.white,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: TravelColors.neutral.gray100,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    color: TravelColors.neutral.black,
  },
  list: {
    flex: 1,
  },
  conversationItem: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: TravelColors.neutral.white,
    borderBottomWidth: 1,
    borderBottomColor: TravelColors.neutral.gray200,
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  conversationContent: {
    flex: 1,
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  conversationName: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
  },
  conversationTime: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.gray400,
  },
  conversationMessage: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.gray600,
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: TravelColors.primary.blue,
  },
  cappyContainer: {
    flex: 1,
  },
  cappyMessages: {
    flex: 1,
  },
  cappyMessagesContent: {
    padding: 16,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  userMessage: {
    justifyContent: 'flex-end',
  },
  assistantMessage: {
    justifyContent: 'flex-start',
  },
  botIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: TravelColors.neutral.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  messageBubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 16,
  },
  userBubble: {
    backgroundColor: TravelColors.primary.blue,
    borderBottomRightRadius: 4,
  },
  assistantBubble: {
    backgroundColor: TravelColors.neutral.white,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
  },
  userText: {
    color: TravelColors.neutral.white,
  },
  assistantText: {
    color: TravelColors.neutral.black,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: TravelColors.neutral.white,
    borderTopWidth: 1,
    borderTopColor: TravelColors.neutral.gray200,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: TravelColors.neutral.gray100,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    color: TravelColors.neutral.black,
    marginRight: 8,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: TravelColors.primary.blue,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
