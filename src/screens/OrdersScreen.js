import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const mockOrders = [
  {
    id: 1,
    date: '2024-01-15',
    status: 'Delivered',
    total: 28.97,
    items: ['Burger', 'Pizza'],
    estimatedTime: null,
  },
  {
    id: 2,
    date: '2024-01-14',
    status: 'In Progress',
    total: 15.99,
    items: ['Pizza'],
    estimatedTime: '25 mins',
  },
  {
    id: 3,
    date: '2024-01-13',
    status: 'Cancelled',
    total: 11.99,
    items: ['Pasta'],
    estimatedTime: null,
  },
];

export default function OrdersScreen() {
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const savedOrders = await AsyncStorage.getItem('orders');
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders));
      } else {
        setOrders(mockOrders);
        await AsyncStorage.setItem('orders', JSON.stringify(mockOrders));
      }
    } catch (error) {
      console.error('Error loading orders:', error);
      setOrders(mockOrders);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return '#28a745';
      case 'In Progress': return '#ff6b35';
      case 'Cancelled': return '#dc3545';
      default: return '#666';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Delivered': return 'checkmark-circle';
      case 'In Progress': return 'time';
      case 'Cancelled': return 'close-circle';
      default: return 'help-circle';
    }
  };

  const filteredOrders = activeTab === 'All' 
    ? orders 
    : orders.filter(order => order.status === activeTab);

  const handleReorder = (order) => {
    Alert.alert(
      'Reorder',
      `Reorder ${order.items.join(', ')} for $${order.total}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reorder', onPress: () => Alert.alert('Success', 'Items added to cart!') },
      ]
    );
  };

  const handleTrackOrder = (order) => {
    if (order.status === 'In Progress') {
      Alert.alert(
        'Order Tracking',
        `Your order is being prepared.\nEstimated delivery: ${order.estimatedTime}\n\nStatus: Cooking in kitchen`
      );
    } else {
      Alert.alert('Tracking', 'This order cannot be tracked.');
    }
  };

  const renderOrder = ({ item }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <Text style={styles.orderId}>Order #{item.id}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
          <Ionicons name={getStatusIcon(item.status)} size={12} color="#fff" />
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>
      
      <Text style={styles.orderDate}>{new Date(item.date).toLocaleDateString()}</Text>
      <Text style={styles.orderItems}>{item.items.join(', ')}</Text>
      <Text style={styles.orderTotal}>Total: ${item.total}</Text>
      
      {item.estimatedTime && (
        <Text style={styles.estimatedTime}>Estimated: {item.estimatedTime}</Text>
      )}
      
      <View style={styles.orderActions}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => handleReorder(item)}
        >
          <Ionicons name="refresh" size={16} color="#ff6b35" />
          <Text style={styles.actionText}>Reorder</Text>
        </TouchableOpacity>
        
        {item.status === 'In Progress' && (
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => handleTrackOrder(item)}
          >
            <Ionicons name="location" size={16} color="#ff6b35" />
            <Text style={styles.actionText}>Track</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.tabContainer}>
        {['All', 'In Progress', 'Delivered', 'Cancelled'].map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {filteredOrders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="receipt-outline" size={80} color="#ccc" />
          <Text style={styles.emptyText}>No orders found</Text>
          <Text style={styles.emptySubtext}>Your order history will appear here</Text>
        </View>
      ) : (
        <FlatList
          data={filteredOrders}
          renderItem={renderOrder}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#f8f8f8',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 20,
    marginHorizontal: 2,
  },
  activeTab: {
    backgroundColor: '#ff6b35',
  },
  tabText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#fff',
  },
  list: {
    padding: 15,
  },
  orderCard: {
    backgroundColor: '#f8f8f8',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  orderDate: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  orderItems: {
    fontSize: 14,
    marginBottom: 5,
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ff6b35',
    marginBottom: 5,
  },
  estimatedTime: {
    fontSize: 14,
    color: '#ff6b35',
    fontWeight: '500',
    marginBottom: 10,
  },
  orderActions: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    backgroundColor: '#fff',
    marginRight: 10,
  },
  actionText: {
    marginLeft: 5,
    fontSize: 12,
    color: '#ff6b35',
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginTop: 20,
    marginBottom: 10,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});