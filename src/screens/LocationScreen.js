import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ScrollView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LocationScreen({ navigation }) {
  const [addresses, setAddresses] = useState([]);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    label: '',
    street: '',
    city: '',
    zipCode: '',
    isDefault: false,
  });

  useEffect(() => {
    loadAddresses();
    getCurrentLocation();
  }, []);

  const loadAddresses = async () => {
    try {
      const savedAddresses = await AsyncStorage.getItem('addresses');
      if (savedAddresses) {
        setAddresses(JSON.parse(savedAddresses));
      } else {
        const defaultAddresses = [
          {
            id: 1,
            label: 'Home',
            street: '123 Main St',
            city: 'New York, NY',
            zipCode: '10001',
            isDefault: true,
          },
          {
            id: 2,
            label: 'Work',
            street: '456 Business Ave',
            city: 'New York, NY',
            zipCode: '10002',
            isDefault: false,
          },
        ];
        setAddresses(defaultAddresses);
        await AsyncStorage.setItem('addresses', JSON.stringify(defaultAddresses));
      }
    } catch (error) {
      console.error('Error loading addresses:', error);
    }
  };

  const getCurrentLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Location permission is required for delivery.');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setCurrentLocation(location);
      
      // Reverse geocoding to get address
      let reverseGeocode = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
      
      if (reverseGeocode.length > 0) {
        const address = reverseGeocode[0];
        console.log('Current address:', address);
      }
    } catch (error) {
      console.error('Error getting location:', error);
      Alert.alert('Error', 'Could not get current location');
    }
  };

  const saveAddress = async () => {
    if (!newAddress.label || !newAddress.street || !newAddress.city) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const address = {
      id: Date.now(),
      ...newAddress,
    };

    let updatedAddresses = [...addresses, address];
    
    if (address.isDefault) {
      updatedAddresses = updatedAddresses.map(addr => ({
        ...addr,
        isDefault: addr.id === address.id,
      }));
    }

    setAddresses(updatedAddresses);
    await AsyncStorage.setItem('addresses', JSON.stringify(updatedAddresses));
    
    setNewAddress({ label: '', street: '', city: '', zipCode: '', isDefault: false });
    setIsAddingAddress(false);
    Alert.alert('Success', 'Address saved successfully!');
  };

  const deleteAddress = async (id) => {
    Alert.alert(
      'Delete Address',
      'Are you sure you want to delete this address?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          onPress: async () => {
            const updatedAddresses = addresses.filter(addr => addr.id !== id);
            setAddresses(updatedAddresses);
            await AsyncStorage.setItem('addresses', JSON.stringify(updatedAddresses));
          },
        },
      ]
    );
  };

  const setDefaultAddress = async (id) => {
    const updatedAddresses = addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id,
    }));
    setAddresses(updatedAddresses);
    await AsyncStorage.setItem('addresses', JSON.stringify(updatedAddresses));
    Alert.alert('Success', 'Default address updated!');
  };

  const renderAddress = (address) => (
    <View key={address.id} style={styles.addressCard}>
      <View style={styles.addressHeader}>
        <View style={styles.addressLabelContainer}>
          <Ionicons 
            name={address.label === 'Home' ? 'home' : address.label === 'Work' ? 'business' : 'location'} 
            size={20} 
            color="#ff6b35" 
          />
          <Text style={styles.addressLabel}>{address.label}</Text>
          {address.isDefault && (
            <View style={styles.defaultBadge}>
              <Text style={styles.defaultText}>Default</Text>
            </View>
          )}
        </View>
        <TouchableOpacity onPress={() => deleteAddress(address.id)}>
          <Ionicons name="trash-outline" size={20} color="#dc3545" />
        </TouchableOpacity>
      </View>
      
      <Text style={styles.addressText}>{address.street}</Text>
      <Text style={styles.addressText}>{address.city} {address.zipCode}</Text>
      
      {!address.isDefault && (
        <TouchableOpacity 
          style={styles.setDefaultButton}
          onPress={() => setDefaultAddress(address.id)}
        >
          <Text style={styles.setDefaultText}>Set as Default</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.currentLocationContainer}>
        <Ionicons name="location" size={24} color="#ff6b35" />
        <View style={styles.currentLocationText}>
          <Text style={styles.currentLocationTitle}>Current Location</Text>
          <Text style={styles.currentLocationSubtitle}>
            {currentLocation ? 'Location detected' : 'Getting location...'}
          </Text>
        </View>
        <TouchableOpacity onPress={getCurrentLocation}>
          <Ionicons name="refresh" size={20} color="#ff6b35" />
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Saved Addresses</Text>
          <TouchableOpacity onPress={() => setIsAddingAddress(!isAddingAddress)}>
            <Ionicons name={isAddingAddress ? "close" : "add"} size={24} color="#ff6b35" />
          </TouchableOpacity>
        </View>

        {isAddingAddress && (
          <View style={styles.addAddressForm}>
            <TextInput
              style={styles.input}
              placeholder="Address Label (Home, Work, etc.)"
              value={newAddress.label}
              onChangeText={(text) => setNewAddress({...newAddress, label: text})}
            />
            <TextInput
              style={styles.input}
              placeholder="Street Address"
              value={newAddress.street}
              onChangeText={(text) => setNewAddress({...newAddress, street: text})}
            />
            <TextInput
              style={styles.input}
              placeholder="City, State"
              value={newAddress.city}
              onChangeText={(text) => setNewAddress({...newAddress, city: text})}
            />
            <TextInput
              style={styles.input}
              placeholder="ZIP Code"
              value={newAddress.zipCode}
              onChangeText={(text) => setNewAddress({...newAddress, zipCode: text})}
              keyboardType="numeric"
            />
            
            <TouchableOpacity 
              style={styles.checkboxContainer}
              onPress={() => setNewAddress({...newAddress, isDefault: !newAddress.isDefault})}
            >
              <Ionicons 
                name={newAddress.isDefault ? "checkbox" : "checkbox-outline"} 
                size={20} 
                color="#ff6b35" 
              />
              <Text style={styles.checkboxText}>Set as default address</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.saveButton} onPress={saveAddress}>
              <Text style={styles.saveButtonText}>Save Address</Text>
            </TouchableOpacity>
          </View>
        )}

        {addresses.map(renderAddress)}
      </View>

      <View style={styles.deliveryInfo}>
        <Ionicons name="information-circle" size={20} color="#666" />
        <Text style={styles.deliveryInfoText}>
          Delivery is available within 5 miles of our restaurant. Delivery fee: $2.99
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  currentLocationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f8f8',
    margin: 15,
    borderRadius: 10,
  },
  currentLocationText: {
    flex: 1,
    marginLeft: 15,
  },
  currentLocationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  currentLocationSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  section: {
    margin: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  addAddressForm: {
    backgroundColor: '#f8f8f8',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  checkboxText: {
    marginLeft: 10,
    fontSize: 14,
  },
  saveButton: {
    backgroundColor: '#ff6b35',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  addressCard: {
    backgroundColor: '#f8f8f8',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  addressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  addressLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  addressLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  defaultBadge: {
    backgroundColor: '#28a745',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    marginLeft: 10,
  },
  defaultText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  addressText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  setDefaultButton: {
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  setDefaultText: {
    color: '#ff6b35',
    fontSize: 14,
    fontWeight: '500',
  },
  deliveryInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 15,
    margin: 15,
    backgroundColor: '#e3f2fd',
    borderRadius: 10,
  },
  deliveryInfoText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});