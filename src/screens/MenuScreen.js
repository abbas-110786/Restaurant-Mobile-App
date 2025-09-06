import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, Alert, TextInput, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCart } from '../context/CartContext';

const menuItems = [
  { id: 1, name: 'Burger', price: 12.99, category: 'Main', rating: 4.5, description: 'Juicy beef burger with fresh vegetables', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200' },
  { id: 2, name: 'Pizza', price: 15.99, category: 'Main', rating: 4.8, description: 'Wood-fired pizza with premium toppings', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=200' },
  { id: 3, name: 'Pasta', price: 11.99, category: 'Main', rating: 4.3, description: 'Fresh pasta with homemade sauce', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=200' },
  { id: 4, name: 'Salad', price: 8.99, category: 'Appetizer', rating: 4.2, description: 'Fresh mixed greens with vinaigrette', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200' },
  { id: 5, name: 'Steak', price: 24.99, category: 'Main', rating: 4.9, description: 'Premium cut grilled to perfection', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200' },
  { id: 6, name: 'Sushi', price: 18.99, category: 'Main', rating: 4.7, description: 'Fresh sashimi and rolls', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=200' },
  { id: 7, name: 'Ice Cream', price: 5.99, category: 'Dessert', rating: 4.4, description: 'Creamy vanilla ice cream', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=200' },
  { id: 8, name: 'Coffee', price: 3.99, category: 'Beverage', rating: 4.1, description: 'Freshly brewed coffee', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=200' },
];

const categories = ['All', 'Main', 'Appetizer', 'Dessert', 'Beverage'];

export default function MenuScreen({ navigation }) {
  const { addToCart } = useCart();
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [favorites, setFavorites] = useState([]);
  const [filteredItems, setFilteredItems] = useState(menuItems);

  useEffect(() => {
    loadFavorites();
  }, []);

  useEffect(() => {
    filterItems();
  }, [searchText, selectedCategory]);

  const loadFavorites = async () => {
    try {
      const favs = await AsyncStorage.getItem('favorites');
      if (favs) setFavorites(JSON.parse(favs));
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  };

  const toggleFavorite = async (itemId) => {
    const newFavorites = favorites.includes(itemId)
      ? favorites.filter(id => id !== itemId)
      : [...favorites, itemId];
    setFavorites(newFavorites);
    await AsyncStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  const filterItems = () => {
    let filtered = menuItems;
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }
    if (searchText) {
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(searchText.toLowerCase()) ||
        item.description.toLowerCase().includes(searchText.toLowerCase())
      );
    }
    setFilteredItems(filtered);
  };

  const handleAddToCart = (item) => {
    console.log('Adding to cart:', item.name);
    try {
      addToCart(item);
      Alert.alert('Success!', `${item.name} added to cart`);
    } catch (error) {
      console.error('Error adding to cart:', error);
      Alert.alert('Error', 'Failed to add item to cart');
    }
  };

  const renderMenuItem = ({ item }) => (
    <View style={styles.menuItem}>
      <Image source={{ uri: item.image }} style={styles.itemImage} />
      <View style={styles.itemInfo}>
        <View style={styles.itemHeader}>
          <Text style={styles.itemName}>{item.name}</Text>
          <TouchableOpacity onPress={() => toggleFavorite(item.id)}>
            <Ionicons 
              name={favorites.includes(item.id) ? 'heart' : 'heart-outline'} 
              size={20} 
              color={favorites.includes(item.id) ? '#ff6b35' : '#666'} 
            />
          </TouchableOpacity>
        </View>
        <Text style={styles.itemDescription}>{item.description}</Text>
        <View style={styles.itemFooter}>
          <Text style={styles.itemPrice}>${item.price}</Text>
          <View style={styles.rating}>
            <Ionicons name="star" size={14} color="#ffd700" />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => handleAddToCart(item)}
        >
          <Text style={styles.addButtonText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search menu items..."
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryContainer}>
        {categories.map(category => (
          <TouchableOpacity
            key={category}
            style={[styles.categoryButton, selectedCategory === category && styles.selectedCategory]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text style={[styles.categoryText, selectedCategory === category && styles.selectedCategoryText]}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={filteredItems}
        renderItem={renderMenuItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    margin: 15,
    paddingHorizontal: 15,
    borderRadius: 25,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
  },
  categoryContainer: {
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  selectedCategory: {
    backgroundColor: '#ff6b35',
  },
  categoryText: {
    color: '#666',
    fontWeight: '500',
  },
  selectedCategoryText: {
    color: '#fff',
  },
  list: {
    padding: 15,
  },
  menuItem: {
    flexDirection: 'row',
    backgroundColor: '#f8f8f8',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    alignItems: 'flex-start',
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 15,
  },
  itemInfo: {
    flex: 1,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  itemDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemPrice: {
    fontSize: 16,
    color: '#ff6b35',
    fontWeight: 'bold',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 14,
    color: '#666',
  },
  addButton: {
    backgroundColor: '#ff6b35',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 10,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});