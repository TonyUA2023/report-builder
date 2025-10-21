// app/building-envelope/index.tsx - FOLLOWING STRUCTURAL DESIGN PATTERN

import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Dimensions,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const { width } = Dimensions.get('window');

interface BuildingEnvelopeCategory {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  icon: string;
  iconType: 'ion' | 'material';
  isAvailable: boolean;
  hasSubcategories?: boolean;
  itemCount?: number;
  availableItems?: number;
}

const buildingEnvelopeCategories: BuildingEnvelopeCategory[] = [
  {
    id: 'curtain-walls',
    number: '1',
    title: 'Curtain Walls / Wall Panels / Veneers',
    icon: 'business-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'eifs',
    number: '2',
    title: 'Exterior Insulation and Finish System (EIFS)',
    icon: 'layers-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'combustible-materials',
    number: '3',
    title: 'Combustible Wall Materials',
    icon: 'flame-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'luminous-exit',
    number: '4',
    title: 'Luminous Exit Path Markings',
    icon: 'exit-outline',
    iconType: 'ion',
    isAvailable: true
  },
  {
    id: 'tenant-protection',
    number: '5',
    title: 'Tenant Protection Plan',
    subtitle: '2 plan types available',
    icon: 'shield-checkmark-outline',
    iconType: 'ion',
    hasSubcategories: true,
    isAvailable: true,
    itemCount: 2,
    availableItems: 2
  },
  {
    id: 'floodproofing',
    number: '6',
    title: 'Floodproofing / FEMA Certificate',
    icon: 'water-outline',
    iconType: 'ion',
    isAvailable: true
  }
];

export default function BuildingEnvelopeScreen() {
  const router = useRouter();

  const handleCategoryPress = (category: BuildingEnvelopeCategory) => {
    if (!category.isAvailable) {
      return;
    }

    if (category.hasSubcategories) {
      if (category.id === 'tenant-protection') {
        router.push(`/building-envelope/tenant-protection`);
      }
    } else {
      router.push(`/forms/dynamic/${category.id}`);
    }
  };

  const renderIcon = (category: BuildingEnvelopeCategory) => {
    const iconSize = 28;
    const iconColor = category.isAvailable ? '#2C3E50' : '#C7C7CC';

    if (category.iconType === 'ion') {
      return <Ionicons name={category.icon as any} size={iconSize} color={iconColor} />;
    } else {
      return <MaterialCommunityIcons name={category.icon as any} size={iconSize} color={iconColor} />;
    }
  };

  const availableCount = buildingEnvelopeCategories.filter(cat => cat.isAvailable).length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#2C3E50" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Building Envelope</Text>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.statsCard}>
          <Text style={styles.statsNumber}>{availableCount}</Text>
          <Text style={styles.statsLabel}>of {buildingEnvelopeCategories.length} available</Text>
        </View>

        <View style={styles.categoriesGrid}>
          {buildingEnvelopeCategories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryCard,
                category.isAvailable && styles.availableCard
              ]}
              onPress={() => handleCategoryPress(category)}
              activeOpacity={category.isAvailable ? 0.7 : 1}
            >
              <View style={styles.cardContent}>
                <View style={styles.iconContainer}>
                  {renderIcon(category)}
                </View>
                
                <View style={styles.textContainer}>
                  <View style={styles.titleRow}>
                    <Text style={[
                      styles.categoryTitle,
                      !category.isAvailable && styles.disabledText
                    ]}>
                      {category.title}
                    </Text>
                  </View>
                  {category.subtitle && (
                    <Text style={[
                      styles.categorySubtitle,
                      !category.isAvailable && styles.disabledText
                    ]}>
                      {category.subtitle}
                    </Text>
                  )}
                  {category.hasSubcategories && category.availableItems && (
                    <Text style={styles.subcategoryInfo}>
                      {category.availableItems}/{category.itemCount} items
                    </Text>
                  )}
                </View>

                {category.isAvailable && (
                  <Ionicons 
                    name="chevron-forward" 
                    size={20} 
                    color="#8E8E93" 
                  />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Available sections are ready to use. Others are in development.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    marginRight: 16,
    padding: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#2C3E50',
  },
  scrollContent: {
    padding: 20,
  },
  statsCard: {
    alignItems: 'center',
    paddingVertical: 24,
    marginBottom: 24,
  },
  statsNumber: {
    fontSize: 48,
    fontWeight: '300',
    color: '#2C3E50',
  },
  statsLabel: {
    fontSize: 16,
    color: '#8E8E93',
    marginTop: 4,
  },
  categoriesGrid: {
    gap: 1,
  },
  categoryCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    marginBottom: 8,
  },
  availableCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  categoryNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
    marginRight: 8,
    minWidth: 24,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2C3E50',
    flex: 1,
  },
  categorySubtitle: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 2,
  },
  subcategoryInfo: {
    fontSize: 12,
    color: '#007AFF',
    marginTop: 4,
  },
  disabledText: {
    color: '#C7C7CC',
  },
  footer: {
    marginTop: 32,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
    lineHeight: 20,
  },
});