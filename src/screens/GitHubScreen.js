import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Alert, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function GitHubScreen() {
  const [stars, setStars] = useState(42);
  const [forks, setForks] = useState(12);

  const openGitHub = () => {
    Linking.openURL('https://github.com/abbas-110786/Restaurant-Mobile-App')
      .catch(() => Alert.alert('Error', 'Could not open GitHub'));
  };

  const openProfile = () => {
    Linking.openURL('https://github.com/abbas-110786')
      .catch(() => Alert.alert('Error', 'Could not open GitHub profile'));
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="logo-github" size={80} color="#333" />
        <Text style={styles.title}>Restaurant Mobile App</Text>
        <Text style={styles.subtitle}>Open Source Project</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.stat}>
          <Ionicons name="star" size={20} color="#ffd700" />
          <Text style={styles.statNumber}>{stars}</Text>
          <Text style={styles.statLabel}>Stars</Text>
        </View>
        <View style={styles.stat}>
          <Ionicons name="git-branch" size={20} color="#666" />
          <Text style={styles.statNumber}>{forks}</Text>
          <Text style={styles.statLabel}>Forks</Text>
        </View>
        <View style={styles.stat}>
          <Ionicons name="code" size={20} color="#ff6b35" />
          <Text style={styles.statNumber}>React Native</Text>
          <Text style={styles.statLabel}>Tech</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About This Project</Text>
        <Text style={styles.description}>
          A modern restaurant mobile app built with React Native and Expo. Features include menu browsing, 
          cart management, order tracking, user authentication, and location services.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Features</Text>
        {[
          'Menu with search and categories',
          'Shopping cart with promo codes',
          'Order history and tracking',
          'User authentication',
          'Location services',
          'Favorites system'
        ].map((feature, index) => (
          <View key={index} style={styles.feature}>
            <Ionicons name="checkmark-circle" size={16} color="#28a745" />
            <Text style={styles.featureText}>{feature}</Text>
          </View>
        ))}
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.primaryButton} onPress={openGitHub}>
          <Ionicons name="logo-github" size={20} color="#fff" />
          <Text style={styles.primaryButtonText}>View Repository</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={openProfile}>
          <Ionicons name="person" size={20} color="#333" />
          <Text style={styles.secondaryButtonText}>Developer Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Made with ❤️ using React Native</Text>
        <Text style={styles.license}>MIT License • Open Source</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#f8f8f8',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureText: {
    marginLeft: 10,
    fontSize: 14,
    color: '#333',
  },
  buttonContainer: {
    padding: 20,
  },
  primaryButton: {
    flexDirection: 'row',
    backgroundColor: '#333',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  secondaryButton: {
    flexDirection: 'row',
    backgroundColor: '#f8f8f8',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  secondaryButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  footer: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f8f8',
  },
  footerText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  license: {
    fontSize: 12,
    color: '#999',
  },
});