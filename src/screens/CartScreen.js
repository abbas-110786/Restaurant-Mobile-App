import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, ScrollView, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCart } from '../context/CartContext';

export default function CartScreen({ navigation }) {
  const { items, removeFromCart, clearCart, total } = useCart();
  const [deliveryOption, setDeliveryOption] = useState('delivery');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  
  console.log('Cart items:', items);
  console.log('Cart total:', total);
  
  const deliveryFee = deliveryOption === 'delivery' ? 2.99 : 0;
  const tax = (total + deliveryFee - discount) * 0.08;
  const finalTotal = total + deliveryFee + tax - discount;

  const handleRemoveItem = (id, name) => {
    Alert.alert(
      'Remove Item',
      `Remove ${name} from cart?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', onPress: () => removeFromCart(id) },
      ]
    );
  };

  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === 'save10') {
      setDiscount(total * 0.1);
      Alert.alert('Success', 'Promo code applied! 10% discount');
    } else if (promoCode.toLowerCase() === 'free5') {
      setDiscount(5);
      Alert.alert('Success', 'Promo code applied! $5 off');
    } else {
      Alert.alert('Error', 'Invalid promo code');
    }
  };

  const handleCheckout = async () => {
    if (items.length === 0) {
      Alert.alert('Empty Cart', 'Please add items to your cart first.');
      return;
    }
    
    const order = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      status: 'In Progress',
      total: finalTotal,
      items: items.map(item => item.name),
      estimatedTime: deliveryOption === 'delivery' ? '35-45 mins' : '15-20 mins',
      deliveryOption,
      paymentMethod,
    };
    
    try {
      const existingOrders = await AsyncStorage.getItem('orders');
      const orders = existingOrders ? JSON.parse(existingOrders) : [];
      orders.unshift(order);
      await AsyncStorage.setItem('orders', JSON.stringify(orders));
    } catch (error) {
      console.error('Error saving order:', error);
    }
    
    Alert.alert(
      'Order Placed!',
      `Your order total is $${finalTotal.toFixed(2)}. Estimated time: ${order.estimatedTime}`,
      [{ text: 'OK', onPress: () => { clearCart(); navigation.navigate('Orders'); } }]
    );
  };

  const renderCartItem = ({ item }) => (
    <View style={styles.cartItem}>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemDetails}>
          ${item.price} x {item.quantity} = ${(item.price * item.quantity).toFixed(2)}
        </Text>
      </View>
      <TouchableOpacity 
        style={styles.removeButton}
        onPress={() => handleRemoveItem(item.id, item.name)}
      >
        <Text style={styles.removeButtonText}>Remove</Text>
      </TouchableOpacity>
    </View>
  );

  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="bag-outline" size={80} color="#ccc" />
        <Text style={styles.emptyText}>Your cart is empty</Text>
        <Text style={styles.emptySubtext}>Add some delicious items to get started</Text>
        <Text style={styles.debugText}>Debug: Items count = {items.length}</Text>
        <TouchableOpacity 
          style={styles.menuButton}
          onPress={() => navigation.navigate('Menu')}
        >
          <Text style={styles.menuButtonText}>Browse Menu</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <FlatList
        data={items}
        renderItem={renderCartItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        scrollEnabled={false}
      />
      
      {/* Delivery Options */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Delivery Options</Text>
        <TouchableOpacity 
          style={[styles.optionButton, deliveryOption === 'delivery' && styles.selectedOption]}
          onPress={() => setDeliveryOption('delivery')}
        >
          <Ionicons name="bicycle" size={20} color={deliveryOption === 'delivery' ? '#fff' : '#666'} />
          <View style={styles.optionText}>
            <Text style={[styles.optionTitle, deliveryOption === 'delivery' && styles.selectedText]}>Delivery</Text>
            <Text style={[styles.optionSubtitle, deliveryOption === 'delivery' && styles.selectedText]}>35-45 mins • $2.99</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.optionButton, deliveryOption === 'pickup' && styles.selectedOption]}
          onPress={() => setDeliveryOption('pickup')}
        >
          <Ionicons name="storefront" size={20} color={deliveryOption === 'pickup' ? '#fff' : '#666'} />
          <View style={styles.optionText}>
            <Text style={[styles.optionTitle, deliveryOption === 'pickup' && styles.selectedText]}>Pickup</Text>
            <Text style={[styles.optionSubtitle, deliveryOption === 'pickup' && styles.selectedText]}>15-20 mins • Free</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Payment Methods */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Payment Method</Text>
        <TouchableOpacity 
          style={[styles.optionButton, paymentMethod === 'card' && styles.selectedOption]}
          onPress={() => setPaymentMethod('card')}
        >
          <Ionicons name="card" size={20} color={paymentMethod === 'card' ? '#fff' : '#666'} />
          <Text style={[styles.optionTitle, paymentMethod === 'card' && styles.selectedText]}>Credit/Debit Card</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.optionButton, paymentMethod === 'cash' && styles.selectedOption]}
          onPress={() => setPaymentMethod('cash')}
        >
          <Ionicons name="cash" size={20} color={paymentMethod === 'cash' ? '#fff' : '#666'} />
          <Text style={[styles.optionTitle, paymentMethod === 'cash' && styles.selectedText]}>Cash on {deliveryOption === 'delivery' ? 'Delivery' : 'Pickup'}</Text>
        </TouchableOpacity>
      </View>

      {/* Promo Code */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Promo Code</Text>
        <View style={styles.promoContainer}>
          <TextInput
            style={styles.promoInput}
            placeholder="Enter promo code"
            value={promoCode}
            onChangeText={setPromoCode}
          />
          <TouchableOpacity style={styles.promoButton} onPress={applyPromoCode}>
            <Text style={styles.promoButtonText}>Apply</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.promoHint}>Try: SAVE10 or FREE5</Text>
      </View>

      {/* Order Summary */}
      <View style={styles.summaryContainer}>
        <Text style={styles.summaryTitle}>Order Summary</Text>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal</Text>
          <Text style={styles.summaryValue}>${total.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Delivery Fee</Text>
          <Text style={styles.summaryValue}>${deliveryFee.toFixed(2)}</Text>
        </View>
        {discount > 0 && (
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Discount</Text>
            <Text style={[styles.summaryValue, styles.discountText]}>-${discount.toFixed(2)}</Text>
          </View>
        )}
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Tax</Text>
          <Text style={styles.summaryValue}>${tax.toFixed(2)}</Text>
        </View>
        <View style={[styles.summaryRow, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>${finalTotal.toFixed(2)}</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
          <Text style={styles.checkoutButtonText}>Place Order • ${finalTotal.toFixed(2)}</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.clearButton} 
          onPress={() => Alert.alert('Clear Cart', 'Remove all items?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Clear', onPress: clearCart }
          ])}
        >
          <Text style={styles.clearButtonText}>Clear Cart</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 20,
    color: '#666',
    marginTop: 20,
    marginBottom: 10,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginBottom: 10,
    textAlign: 'center',
  },
  debugText: {
    fontSize: 12,
    color: '#ff6b35',
    marginBottom: 20,
    textAlign: 'center',
  },
  menuButton: {
    backgroundColor: '#ff6b35',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  menuButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  list: {
    padding: 15,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: '#f8f8f8',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  itemDetails: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  removeButton: {
    backgroundColor: '#ff4444',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
  },
  removeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  section: {
    margin: 15,
    marginBottom: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f8f8',
    borderRadius: 10,
    marginBottom: 10,
  },
  selectedOption: {
    backgroundColor: '#ff6b35',
  },
  optionText: {
    marginLeft: 15,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  optionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  selectedText: {
    color: '#fff',
  },
  promoContainer: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  promoInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginRight: 10,
  },
  promoButton: {
    backgroundColor: '#ff6b35',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
  },
  promoButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  promoHint: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
  summaryContainer: {
    margin: 15,
    padding: 15,
    backgroundColor: '#f8f8f8',
    borderRadius: 10,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '500',
  },
  discountText: {
    color: '#28a745',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    paddingTop: 8,
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ff6b35',
  },
  footer: {
    padding: 20,
  },
  checkoutButton: {
    backgroundColor: '#28a745',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  clearButton: {
    backgroundColor: '#666',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 14,
  },
});