import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Search, ShoppingCart, Star } from 'lucide-react-native';
import { TopNavBar } from '@/components/ui/TopNavBar';
import { TravelColors } from '@/constants/Colors';
import { MOCK_PRODUCTS } from '@/utils/mockData';
import { useCartStore } from '@/store/cartStore';
import { Product } from '@/types/product';

export default function ShopScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { addToCart, getTotalItems } = useCartStore();
  
  // Get unique categories from products
  const categories = ['All', ...new Set(MOCK_PRODUCTS.map(product => product.category))];
  
  // Filter products based on search and category
  const filteredProducts = MOCK_PRODUCTS.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const renderProduct = ({ item }: { item: Product }) => (
    <View style={styles.productCard}>
      <Image source={{ uri: item.images[0] }} style={styles.productImage} />
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productDescription} numberOfLines={2}>{item.description}</Text>
        <View style={styles.ratingContainer}>
          <Star size={16} color={TravelColors.accent.gold} fill={TravelColors.accent.gold} />
          <Text style={styles.ratingText}>{item.rating}</Text>
          <Text style={styles.reviewCount}>({item.reviewCount})</Text>
        </View>
        <View style={styles.productFooter}>
          <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>
          <TouchableOpacity 
            style={styles.addToCartButton}
            onPress={() => addToCart(item)}
          >
            <Text style={styles.addToCartText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <TopNavBar title="Travel Shop" />
      
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Search size={20} color={TravelColors.neutral.gray400} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search travel products..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={TravelColors.neutral.gray400}
          />
        </View>
        
        <TouchableOpacity 
          style={styles.cartButton}
          onPress={() => router.push('/cart')}
        >
          <ShoppingCart size={24} color={TravelColors.neutral.black} />
          {getTotalItems() > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{getTotalItems()}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
      
      <View style={styles.categoryContainer}>
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.categoryChip,
                selectedCategory === item && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(item)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === item && styles.categoryTextActive,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.categoryList}
        />
      </View>
      
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.productList}
        showsVerticalScrollIndicator={false}
        numColumns={2}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: TravelColors.neutral.gray100,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: TravelColors.neutral.white,
    gap: 12,
  },
  searchBar: {
    flex: 1,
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
  cartButton: {
    position: 'relative',
    padding: 8,
  },
  cartBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: TravelColors.semantic.error,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  cartBadgeText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 10,
    color: TravelColors.neutral.white,
    fontWeight: 'bold',
  },
  categoryContainer: {
    backgroundColor: TravelColors.neutral.white,
    borderBottomWidth: 1,
    borderBottomColor: TravelColors.neutral.gray200,
  },
  categoryList: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: TravelColors.neutral.gray100,
    marginRight: 8,
  },
  categoryChipActive: {
    backgroundColor: TravelColors.primary.blue,
  },
  categoryText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.gray600,
  },
  categoryTextActive: {
    color: TravelColors.neutral.white,
    fontWeight: 'bold',
  },
  productList: {
    padding: 12,
  },
  productCard: {
    flex: 1,
    backgroundColor: TravelColors.neutral.white,
    borderRadius: 12,
    margin: 6,
    overflow: 'hidden',
    maxWidth: '47%',
  },
  productImage: {
    width: '100%',
    height: 150,
    backgroundColor: TravelColors.neutral.gray200,
  },
  productInfo: {
    padding: 12,
  },
  productName: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 14,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
    marginBottom: 4,
  },
  productDescription: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.gray600,
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.black,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  reviewCount: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.gray600,
    marginLeft: 4,
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productPrice: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 16,
    fontWeight: 'bold',
    color: TravelColors.neutral.black,
  },
  addToCartButton: {
    backgroundColor: TravelColors.primary.blue,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  addToCartText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: TravelColors.neutral.white,
    fontWeight: 'bold',
  },
});