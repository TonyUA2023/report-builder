// app/(tabs)/index.tsx - UPDATED WITH MEP ROUTE

import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Dimensions,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width, height } = Dimensions.get('window');

interface CategoryItem {
  id: string;
  title: string;
  icon: string;
  iconType: 'ion' | 'material' | 'fa5';
  color: string;
  gradient: string[];
}

const categories: CategoryItem[] = [
  {
    id: 'structural',
    title: 'STRUCTURAL',
    icon: 'hammer',
    iconType: 'fa5',
    color: '#FF6B35',
    gradient: ['#FF6B35', '#FF8551'],
  },
  {
    id: 'building-envelope',
    title: 'BUILDING ENVELOPE & ARCHITECTURAL',
    icon: 'office-building',
    iconType: 'material',
    color: '#4A90E2',
    gradient: ['#4A90E2', '#5BA0F2'],
  },
  {
    id: 'geotechnical',
    title: 'GEOTECHNICAL / FOUNDATIONS',
    icon: 'layers',
    iconType: 'material',
    color: '#8B572A',
    gradient: ['#8B572A', '#A66F3E'],
  },
  {
    id: 'fire-protection',
    title: 'FIRE PROTECTION / LIFE SAFETY',
    icon: 'fire-extinguisher',
    iconType: 'fa5',
    color: '#E74C3C',
    gradient: ['#E74C3C', '#F76252'],
  },
  {
    id: 'mep',
    title: 'MEP (MECHANICAL, ELECTRICAL, PLUMBING)',
    icon: 'settings',
    iconType: 'ion',
    color: '#9B59B6',
    gradient: ['#9B59B6', '#B07CC6'],
  },
  {
    id: 'energy-code',
    title: 'ENERGY CODE / PROGRESS',
    icon: 'flash',
    iconType: 'ion',
    color: '#27AE60',
    gradient: ['#27AE60', '#3DC773'],
  },
];

export default function HomeScreen() {
  const router = useRouter();

  const handleCategoryPress = (categoryId: string) => {
    if (categoryId === 'structural') {
      router.push('/structural');
    } else if (categoryId === 'building-envelope') {
      router.push('/building-envelope');
    } else if (categoryId === 'geotechnical') {
      router.push('/geotechnical');
    } else if (categoryId === 'fire-protection') {
      router.push('/fire-protection');
    } else if (categoryId === 'mep') {
      router.push('/mep');
    } else if (categoryId === 'energy-code') {
      router.push('/energy-code');
    } else {
      alert('Category not available yet.');
    }
  };

  const renderIcon = (item: CategoryItem) => {
    const iconSize = 28;
    const iconColor = '#FFFFFF';

    switch (item.iconType) {
      case 'ion':
        return <Ionicons name={item.icon as any} size={iconSize} color={iconColor} />;
      case 'material':
        return <MaterialCommunityIcons name={item.icon as any} size={iconSize} color={iconColor} />;
      case 'fa5':
        return <FontAwesome5 name={item.icon as any} size={iconSize} color={iconColor} />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="transparent"
        barStyle="light-content"
        translucent={true}
      />

      {/* Custom Header */}
      <LinearGradient
        colors={['#1E3A5F', '#2C3E50']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.headerTitle}>REPORT BUILDER</Text>
              <View style={styles.headerProContainer}>
                <Text style={styles.headerPro}>PRO</Text>
                <View style={styles.proDot} />
              </View>
            </View>
            <TouchableOpacity style={styles.menuButton}>
              <Ionicons name="menu" size={28} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Contact Info */}
          <View style={styles.contactInfo}>
            <View style={styles.contactRow}>
              <Ionicons name="mail-outline" size={16} color="#F8F9FA" />
              <Text style={styles.contactText}>trsia.nyc.ny@gmail.com</Text>
            </View>
            <View style={styles.contactRow}>
              <Ionicons name="call-outline" size={16} color="#F8F9FA" />
              <Text style={styles.contactText}>+1 929 867 1750</Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Categories Grid */}
      <SafeAreaView style={styles.safeContent}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.sectionTitle}>Select Inspection Type</Text>

          <View style={styles.categoriesGrid}>
            {categories.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.categoryCard}
                onPress={() => handleCategoryPress(item.id)}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={item.gradient}
                  style={styles.categoryGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <View style={styles.categoryIconContainer}>
                    {renderIcon(item)}
                  </View>
                  <Text style={styles.categoryTitle} numberOfLines={2}>
                    {item.title}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}

            {/* Favorites Category */}
            <TouchableOpacity
              style={styles.categoryCard}
              onPress={() => router.push('/(tabs)/favorites')}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['#F39C12', '#F5B041']}
                style={styles.categoryGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={styles.categoryIconContainer}>
                  <Ionicons name="star" size={28} color="#FFFFFF" />
                </View>
                <Text style={styles.categoryTitle}>FAVORITES</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Quick Actions */}
          <View style={styles.quickActions}>
            <Text style={styles.quickActionsTitle}>Quick Actions</Text>
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="camera-outline" size={24} color="#1E3A5F" />
                <Text style={styles.actionButtonText}>Camera</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="document-text-outline" size={24} color="#1E3A5F" />
                <Text style={styles.actionButtonText}>Recent</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="cloud-upload-outline" size={24} color="#1E3A5F" />
                <Text style={styles.actionButtonText}>Upload</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  safeContent: {
    flex: 1,
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 50 : StatusBar.currentHeight + 10,
    paddingBottom: 20,
  },
  headerContent: {
    paddingHorizontal: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  headerTitle: {
    fontSize: width < 380 ? 22 : 24,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  headerProContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  headerPro: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FF6B35',
    letterSpacing: 2,
  },
  proDot: {
    width: 6,
    height: 6,
    backgroundColor: '#FFA500',
    borderRadius: 3,
    marginLeft: 4,
    marginTop: -8,
  },
  menuButton: {
    padding: 8,
  },
  contactInfo: {
    gap: 6,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  contactText: {
    fontSize: width < 380 ? 12 : 13,
    color: '#F8F9FA',
    opacity: 0.9,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: width < 380 ? 20 : 22,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 20,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -5,
  },
  categoryCard: {
    width: (width - 50) / 2,
    height: width < 380 ? 140 : 160,
    margin: 5,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  categoryGradient: {
    flex: 1,
    padding: 15,
    justifyContent: 'space-between',
  },
  categoryIconContainer: {
    width: 50,
    height: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryTitle: {
    fontSize: width < 380 ? 12 : 14,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 18,
  },
  quickActions: {
    marginTop: 30,
  },
  quickActionsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 15,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 5,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  actionButtonText: {
    fontSize: 12,
    color: '#2C3E50',
    marginTop: 5,
    fontWeight: '500',
  },
});